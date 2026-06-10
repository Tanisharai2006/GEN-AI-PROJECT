const mongoose = require('mongoose');

/**
 * - job descriptiption schema : String
 * - resume text  : String
 * - Self description  : String
 * 
 * - matchScore : Number
 * 
 * - Technical questions :
 *        [{
 *            question : "",
 *            intention : "",
 *            answer : "",
 *          }]
 * - Behaviour question : 
 *         [{
 *            question : "",
 *            intention : "",
 *            answer : "",
 *          }]
 * -skill gaps : 
 *         [{
 *            skill : "",
 *            severity : {
 *               type : String,
 *               enum : ["low",'Medium,"high"]
 *                }
 *          }]
 * - Preparation plan :
 *    [{
 *      day : Number,
 *      focus : String,
 *      tasks : [String]
 *    }]
 */


