
const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
    {
        // User who created the post
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        // Citizen's name or police officer's name
        reporterName: {
            type: String,
            required: true,
            trim: true
        },

        // Type of post
        postType: {
            type: String,
            enum: ['citizenReport', 'policePost'],
            default: 'citizenReport',
            required: true
        },

        // Police information (used for police posts)
        policeRank: {
            type: String,
            default: '',
            trim: true
        },

        policeStation: {
            type: String,
            default: '',
            trim: true
        },

        // Location related to the report or post
        location: {
            type: String,
            required: true,
            trim: true
        },

        // Post content
        description: {
            type: String,
            required: true,
            trim: true
        },

        // Uploaded evidence or post attachments
        attachments: [
            {
                originalName: {
                    type: String,
                    required: true
                },

                fileName: {
                    type: String,
                    required: true
                },

                fileUrl: {
                    type: String,
                    required: true
                },

                fileType: {
                    type: String,
                    required: true
                }
            }
        ],

        // Users who have marked this post as read
        readBy: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User'
            }
        ],

        // Citizen report status
        status: {
            type: String,
            enum: ['Pending', 'Action Taken'],
            default: 'Pending'
        },

        // Police officer who marked a citizen report
        markedByPolice: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },

        actionTakenAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Report', reportSchema);
