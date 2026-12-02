
const mongoose = require('mongoose');

const policeRanks = [
    'Inspector General of Police (IGP)',
    'Additional Inspector General of Police (Addl. IGP)',
    'Deputy Inspector General of Police (DIG)',
    'Additional Deputy Inspector General of Police (Addl. DIG)',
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

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true
        },

        dob: {
            type: Date,
            required: function () {
                return this.accountType === 'user';
            }
        },

        nid: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        address: {
            type: String,
            required: function () {
                return this.accountType === 'user';
            },
            trim: true
        },

        accountType: {
            type: String,
            enum: ['user', 'police'],
            required: true
        },

        policeId: {
            type: String,
            required: function () {
                return this.accountType === 'police';
            },
            unique: true,
            sparse: true,
            trim: true
        },

        policeStation: {
            type: String,
            required: function () {
                return this.accountType === 'police';
            },
            trim: true
        },

        policeRank: {
            type: String,
            enum: policeRanks,
            required: function () {
                return this.accountType === 'police';
            },
            trim: true
        },

        passwordHash: {
            type: String,
            required: true
        },

        isPoliceVerified: {
            type: Boolean,
            default: false
        },

        // Optional profile picture
        profilePicture: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('User', userSchema);
