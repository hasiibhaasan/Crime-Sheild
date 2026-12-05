
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cloudinary = require('cloudinary').v2;

const User = require('./models/User');
const Report = require('./models/Report');

dotenv.config();

const app = express();

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const policeRanks = [
    'Inspector General of Police (IGP)',
    'Additional Inspector General of Police (Addl. IGP)',
    'Deputy Inspector General of Police (DIG)',
    'Superintendent of Police (SP)',
    'Additional Superintendent of Police (Addl. SP)',
    'Senior Assistant Superintendent of Police (Senior ASP)',
    'Assistant Superintendent of Police (ASP)',
    'Inspector',
    'Sub-Inspector (SI)',
    'Sergeant',
    'Assistant Sub-Inspector (ASI)',
    'Head Constable',
    'Nayek',
    'Constable',
    'Commissioner of Police',
    'Additional Commissioner of Police',
    'Joint Commissioner of Police',
    'Deputy Commissioner of Police (DC)',
    'Additional Deputy Commissioner of Police (Addl. DC)',
    'Assistant Commissioner of Police (AC)',
    'Officer-in-Charge (OC)',
    'Traffic Inspector',
    'Town Sub-Inspector (TSI)',
    'Assistant Town Sub-Inspector (ATSI)',
    'Other'
];

// Create uploads folder
const uploadsFolder = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadsFolder)) {
    fs.mkdirSync(uploadsFolder, { recursive: true });
}

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://crime-sheild.vercel.app'
    ]
}));

app.use(express.json());
app.use('/uploads', express.static(uploadsFolder));

// Request logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Multer storage for report attachments
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsFolder);
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + '-' +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }
});

// Allowed attachment types
const allowedExtensions = [
    '.jpg', '.jpeg', '.png', '.webp',
    '.pdf', '.doc', '.docx'
];

const upload = multer({
    storage,

    limits: {
        fileSize: 10 * 1024 * 1024,
        files: 10
    },

    fileFilter: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();

        if (allowedExtensions.includes(extension)) {
            cb(null, true);
        } else {
            cb(new Error(
                'Only JPG, JPEG, PNG, WEBP, PDF, DOC and DOCX files are allowed.'
            ));
        }
    }
});

// Profile picture upload uses memory storage.
// The image will be sent directly to Cloudinary.
const profilePictureUpload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    },

    fileFilter: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();

        const allowedImageExtensions = [
            '.jpg', '.jpeg', '.png', '.webp'
        ];

        const allowedMimeTypes = [
            'image/jpeg', 'image/png', 'image/webp'
        ];

        if (
            allowedImageExtensions.includes(extension) &&
            allowedMimeTypes.includes(file.mimetype)
        ) {
            cb(null, true);
        } else {
            cb(new Error(
                'Profile picture must be JPG, JPEG, PNG or WEBP.'
            ));
        }
    }
});

// Upload image buffer to Cloudinary
const uploadProfilePictureToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: 'crime-sheild/profile-pictures',
                resource_type: 'image'
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );

        stream.end(fileBuffer);
    });
};

// Handle attachment upload errors
const handleUpload = (req, res, next) => {
    upload.array('evidence', 10)(req, res, (err) => {
        if (err) {
            return res.status(400).json({
                message: err.message
            });
        }

        next();
    });
};

// Home
app.get('/', (req, res) => {
    res.send('Crime Sheild Backend is Running!');
});

// REGISTER
app.post('/api/register', async (req, res) => {
    try {
        const {
            fullName,
            dob,
            nid,
            address,
            accountType,
            policeId,
            policeStation,
            policeRank,
            password
        } = req.body;

        if (!fullName || !nid || !password || !accountType) {
            return res.status(400).json({
                message: 'Please provide all required information.'
            });
        }

        if (!['user', 'police'].includes(accountType)) {
            return res.status(400).json({
                message: 'Invalid account type.'
            });
        }

        if (accountType === 'user' && (!dob || !address)) {
            return res.status(400).json({
                message: 'Date of birth and address are required.'
            });
        }

        if (accountType === 'police') {
            if (!policeId || !policeStation || !policeRank) {
                return res.status(400).json({
                    message: 'Police ID, police station and police rank are required.'
                });
            }

            if (!policeRanks.includes(policeRank)) {
                return res.status(400).json({
                    message: 'Please select a valid police rank.'
                });
            }
        }

        const existingNID = await User.findOne({ nid });

        if (existingNID) {
            return res.status(400).json({
                message: 'This NID is already registered.'
            });
        }

        if (accountType === 'police') {
            const existingPoliceId = await User.findOne({ policeId });

            if (existingPoliceId) {
                return res.status(400).json({
                    message: 'This Police ID is already registered.'
                });
            }
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const newUser = new User({
            fullName,
            dob: accountType === 'user' ? dob : undefined,
            nid,
            address: accountType === 'user' ? address : undefined,
            accountType,
            policeId: accountType === 'police' ? policeId : undefined,
            policeStation: accountType === 'police' ? policeStation : undefined,
            policeRank: accountType === 'police' ? policeRank : undefined,
            passwordHash,
            isPoliceVerified: false
        });

        await newUser.save();

        res.status(201).json({
            message: 'Registration successful!'
        });

    } catch (error) {
        console.error('Registration Error:', error);

        res.status(500).json({
            message: 'Registration failed.',
            error: error.message
        });
    }
});

// LOGIN
app.post('/api/login', async (req, res) => {
    try {
        const {
            nid,
            password,
            accountType,
            policeId
        } = req.body;

        if (!nid || !password || !accountType) {
            return res.status(400).json({
                message: 'Please provide all login information.'
            });
        }

        const user = await User.findOne({
            nid,
            accountType
        });

        if (!user) {
            return res.status(400).json({
                message: 'Account not found.'
            });
        }

        if (accountType === 'police' && user.policeId !== policeId) {
            return res.status(400).json({
                message: 'Incorrect Police ID.'
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({
                message: 'Incorrect password.'
            });
        }

        res.status(200).json({
            message: 'Login successful!',

            user: {
                id: user._id,
                fullName: user.fullName,
                dob: user.dob,
                nid: user.nid,
                address: user.address,
                accountType: user.accountType,
                policeId: user.policeId,
                policeStation: user.policeStation,
                policeRank: user.policeRank || '',
                isPoliceVerified: user.isPoliceVerified,
                profilePicture: user.profilePicture || ''
            }
        });

    } catch (error) {
        console.error('Login Error:', error);

        res.status(500).json({
            message: 'Login failed.',
            error: error.message
        });
    }
});

// EDIT PROFILE
app.put('/api/profile/:id', async (req, res) => {
    try {
        const userId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: 'Invalid user ID.'
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        const { fullName } = req.body;

        if (!fullName || !fullName.trim()) {
            return res.status(400).json({
                message: 'Full name is required.'
            });
        }

        user.fullName = fullName.trim();

        if (user.accountType === 'user') {
            const { dob, address } = req.body;

            if (!dob || !address || !address.trim()) {
                return res.status(400).json({
                    message: 'Date of birth and address are required.'
                });
            }

            if (isNaN(new Date(dob).getTime())) {
                return res.status(400).json({
                    message: 'Please provide a valid date of birth.'
                });
            }

            user.dob = dob;
            user.address = address.trim();
        }

        if (user.accountType === 'police') {
            const { policeStation, policeRank } = req.body;

            if (!policeStation || !policeStation.trim() || !policeRank) {
                return res.status(400).json({
                    message: 'Police station and police rank are required.'
                });
            }

            if (!policeRanks.includes(policeRank)) {
                return res.status(400).json({
                    message: 'Please select a valid police rank.'
                });
            }

            user.policeStation = policeStation.trim();
            user.policeRank = policeRank;
        }

        // NID and Police ID cannot be changed.
        await user.save();

        res.status(200).json({
            message: 'Profile updated successfully!',

            user: {
                id: user._id,
                fullName: user.fullName,
                dob: user.dob,
                nid: user.nid,
                address: user.address,
                accountType: user.accountType,
                policeId: user.policeId,
                policeStation: user.policeStation,
                policeRank: user.policeRank || '',
                isPoliceVerified: user.isPoliceVerified,
                profilePicture: user.profilePicture || ''
            }
        });

    } catch (error) {
        console.error('Edit Profile Error:', error);

        res.status(500).json({
            message: 'Could not update profile.',
            error: error.message
        });
    }
});

// UPLOAD PROFILE PICTURE TO CLOUDINARY
app.post(
    '/api/profile-picture',
    (req, res, next) => {
        profilePictureUpload.single('profilePicture')(req, res, (err) => {
            if (err) {
                return res.status(400).json({
                    message: err.message
                });
            }

            next();
        });
    },
    async (req, res) => {
        try {
            const { userId } = req.body;

            if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
                return res.status(400).json({
                    message: 'Valid user ID is required.'
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    message: 'Please select a profile picture.'
                });
            }

            const user = await User.findById(userId);

            if (!user) {
                return res.status(404).json({
                    message: 'User not found.'
                });
            }

            // Upload the selected image to Cloudinary.
            const cloudinaryResult =
                await uploadProfilePictureToCloudinary(req.file.buffer);

            // Save the permanent HTTPS image URL in MongoDB.
            user.profilePicture = cloudinaryResult.secure_url;

            await user.save();

            res.status(200).json({
                message: 'Profile picture uploaded successfully!',
                profilePicture: user.profilePicture
            });

        } catch (error) {
            console.error('Profile Picture Upload Error:', error);

            res.status(500).json({
                message: 'Could not upload profile picture.',
                error: error.message
            });
        }
    }
);

// CREATE CITIZEN REPORT OR POLICE POST
app.post('/api/reports', handleUpload, async (req, res) => {
    try {
        const {
            userId,
            location,
            description,
            postType
        } = req.body;

        const selectedPostType = postType || 'citizenReport';

        if (!userId || !description) {
            return res.status(400).json({
                message: 'User ID and post description are required.'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: 'Invalid user ID.'
            });
        }

        if (!['citizenReport', 'policePost'].includes(selectedPostType)) {
            return res.status(400).json({
                message: 'Invalid post type.'
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        if (selectedPostType === 'citizenReport') {
            if (user.accountType !== 'user') {
                return res.status(403).json({
                    message: 'Only citizen accounts can submit crime reports.'
                });
            }

            if (!location || !location.trim()) {
                return res.status(400).json({
                    message: 'Report location is required.'
                });
            }
        }

        if (selectedPostType === 'policePost') {
            if (user.accountType !== 'police') {
                return res.status(403).json({
                    message: 'Only police accounts can create police posts.'
                });
            }

            if (!user.policeRank || !user.policeStation) {
                return res.status(400).json({
                    message: 'Your police rank or station is missing from your profile.'
                });
            }
        }

        const attachments = (req.files || []).map(file => ({
            originalName: file.originalname,
            fileName: file.filename,
            fileUrl: `/uploads/${file.filename}`,
            fileType: file.mimetype
        }));

        const newReport = new Report({
            user: user._id,
            reporterName: user.fullName,
            postType: selectedPostType,

            policeRank: selectedPostType === 'policePost'
                ? user.policeRank
                : '',

            policeStation: selectedPostType === 'policePost'
                ? user.policeStation
                : '',

            location: selectedPostType === 'policePost'
                ? user.policeStation
                : location.trim(),

            description: description.trim(),
            attachments,
            status: 'Pending'
        });

        await newReport.save();

        res.status(201).json({
            message: selectedPostType === 'policePost'
                ? 'Police post published successfully!'
                : 'Report submitted successfully!',

            report: newReport
        });

    } catch (error) {
        console.error('Post Creation Error:', error);

        res.status(500).json({
            message: 'Could not create post.',
            error: error.message
        });
    }
});

// GET ALL POSTS
// Send ?userId=... to know whether the current user has read each post.
app.get('/api/reports', async (req, res) => {
    try {
        const { userId } = req.query;

        if (userId && !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: 'Invalid user ID.'
            });
        }

        const reports = await Report.find()
            .populate(
                'markedByPolice',
                'fullName policeStation policeRank'
            )
            .populate(
                'user',
                'fullName accountType policeRank policeStation profilePicture'
            )
            .sort({ createdAt: -1 });

        const reportsWithReadInfo = reports.map(report => {
            const reportObject = report.toObject();

            const readBy = report.readBy || [];

            reportObject.readCount = readBy.length;

            reportObject.isReadByCurrentUser = userId
                ? readBy.some(id => String(id) === String(userId))
                : false;

            // Do not send the full list of user IDs to the frontend.
            delete reportObject.readBy;

            return reportObject;
        });

        res.status(200).json(reportsWithReadInfo);

    } catch (error) {
        console.error('Get Reports Error:', error);

        res.status(500).json({
            message: 'Could not load posts.',
            error: error.message
        });
    }
});

// MARK OR UNMARK A POST AS READ
app.post('/api/reports/:id/read', async (req, res) => {
    try {
        const reportId = req.params.id;
        const { userId } = req.body;

        if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: 'Valid user ID is required.'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(reportId)) {
            return res.status(400).json({
                message: 'Invalid post ID.'
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        const report = await Report.findById(reportId);

        if (!report) {
            return res.status(404).json({
                message: 'Post not found.'
            });
        }

        if (!Array.isArray(report.readBy)) {
            report.readBy = [];
        }

        const alreadyRead = report.readBy.some(
            id => String(id) === String(user._id)
        );

        if (alreadyRead) {
            report.readBy = report.readBy.filter(
                id => String(id) !== String(user._id)
            );
        } else {
            report.readBy.push(user._id);
        }

        await report.save();

        res.status(200).json({
            message: alreadyRead
                ? 'Post marked as unread.'
                : 'Post marked as read.',

            readCount: report.readBy.length,
            isReadByCurrentUser: !alreadyRead
        });

    } catch (error) {
        console.error('Read Post Error:', error);

        res.status(500).json({
            message: 'Could not update read status.',
            error: error.message
        });
    }
});

// DELETE OWN REPORT OR POLICE POST
app.delete('/api/reports/:id', async (req, res) => {
    try {
        const reportId = req.params.id;
        const { userId } = req.body;

        if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: 'Valid user ID is required.'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(reportId)) {
            return res.status(400).json({
                message: 'Invalid post ID.'
            });
        }

        const report = await Report.findById(reportId);

        if (!report) {
            return res.status(404).json({
                message: 'Post not found.'
            });
        }

        if (String(report.user) !== String(userId)) {
            return res.status(403).json({
                message: 'You can only delete your own posts.'
            });
        }

        const attachments = report.attachments || [];

        await Report.findByIdAndDelete(reportId);

        for (const file of attachments) {
            if (!file.fileName) {
                continue;
            }

            const safeFileName = path.basename(file.fileName);
            const filePath = path.join(uploadsFolder, safeFileName);

            try {
                await fs.promises.unlink(filePath);
            } catch (fileError) {
                if (fileError.code !== 'ENOENT') {
                    console.error(
                        'Could not delete post attachment:',
                        fileError.message
                    );
                }
            }
        }

        return res.status(200).json({
            message: 'Post deleted successfully!',
            reportId
        });

    } catch (error) {
        console.error('Delete Post Error:', error);

        res.status(500).json({
            message: 'Could not delete post.',
            error: error.message
        });
    }
});

// POLICE MARK CITIZEN REPORT AS ACTION TAKEN
app.post('/api/reports/:id/action', async (req, res) => {
    try {
        const { policeId } = req.body;
        const reportId = req.params.id;

        if (!policeId || !mongoose.Types.ObjectId.isValid(policeId)) {
            return res.status(400).json({
                message: 'Valid police user ID is required.'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(reportId)) {
            return res.status(400).json({
                message: 'Invalid report ID.'
            });
        }

        const police = await User.findById(policeId);

        if (!police || police.accountType !== 'police') {
            return res.status(403).json({
                message: 'Only police accounts can mark reports.'
            });
        }

        const report = await Report.findById(reportId);

        if (!report) {
            return res.status(404).json({
                message: 'Report not found.'
            });
        }

        if (report.postType === 'policePost') {
            return res.status(400).json({
                message: 'Police posts cannot be marked as Action Taken.'
            });
        }

        report.status = 'Action Taken';
        report.markedByPolice = police._id;
        report.actionTakenAt = new Date();

        await report.save();

        // Populate the officer's name and rank before returning the report.
        const updatedReport = await Report.findById(report._id)
            .populate('markedByPolice', 'fullName policeRank');

        res.status(200).json({
            message: 'Report marked as Action Taken.',
            report: updatedReport
        });

    } catch (error) {
        console.error('Police Action Error:', error);

        res.status(500).json({
            message: 'Could not update report status.',
            error: error.message
        });
    }
});

// MongoDB Connection and Server Start
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!');

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.error('MongoDB Connection Error:', error.message);
    });
