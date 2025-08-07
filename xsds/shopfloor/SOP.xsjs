// this function is use to upload entity.
var responseBody = "";
var requType = "";
var ticktNum = "";
var slctdSOPFileName = "";
var slctdSOPId = "";
var SOPUpdateObject = "";
var SOPcomments = "";
var SOPNameTF = "";
var ExpirationDateTF = "";
var ParentSOPNameTF = "";
var VersionTF = "";
var ButtonValue = "";
var slctdStatus = "";

function isFileUploaderEntity(entity) {
    if (entity.headers) {
        var i;
        var fileName = null;
        for (i = 0; i < entity.headers.length; i++) {
            if (entity.headers[i].name && (entity.headers[i].name === "~content_filename")) {
                fileName = entity.headers[i].value;
            }
        }
        return fileName;
    }
    return null;
}
// this function is use to get file.
function getFile() {
    var ticketAttachJson = {};
    try {
        var contents = null;
        var fileName = "";
        var type = "";
        var sessinUsrId = "";
        var i;
        for (i = 0; i < $.request.entities.length; i++) {
            fileName = isFileUploaderEntity($.request.entities[i]);
            if (fileName !== null && fileName !== undefined) {
                type = $.request.entities[i].contentType;
                contents = $.request.entities[i].body.asArrayBuffer();
                break;
            }
        }
        for (i = 0; i < $.request.parameters.length; ++i) {
            if ($.request.parameters[i].name == "sessionUserId") {
                sessinUsrId = $.request.parameters[i].value;
                responseBody = responseBody + "sessinUsrId: " + sessinUsrId;
                //break;
            } else if ($.request.parameters[i].name == "slctdFileName") {
                slctdSOPFileName = $.request.parameters[i].value;
                responseBody = responseBody + "slctdFileName : " + slctdSOPFileName;
                //break;
            } else if ($.request.parameters[i].name == "slctdId") {
                slctdSOPId = $.request.parameters[i].value;
                responseBody = responseBody + "slctdId: " + slctdSOPId;
                //break;
            } else if ($.request.parameters[i].name == "comments") {
                SOPcomments = $.request.parameters[i].value;
                responseBody = responseBody + "comments: " + SOPcomments;
                //break;
            } else if ($.request.parameters[i].name == "SOPNameTF") {
                SOPNameTF = $.request.parameters[i].value;
                responseBody = responseBody + "SOPNameTF: " + SOPNameTF;
                //break;
            } else if ($.request.parameters[i].name == "ExpirationDateTF") {
                ExpirationDateTF = $.request.parameters[i].value;
                responseBody = responseBody + "ExpirationDateTF: " + ExpirationDateTF;
                //break;
            } else if ($.request.parameters[i].name == "ParentSOPNameTF") {
                ParentSOPNameTF = $.request.parameters[i].value;
                responseBody = responseBody + "ParentSOPNameTF: " + ParentSOPNameTF;
                //break;
            } else if ($.request.parameters[i].name == "VersionTF") {
                VersionTF = $.request.parameters[i].value;
                responseBody = responseBody + "VersionTF: " + VersionTF;
                //break;
            } else if ($.request.parameters[i].name == "ButtonValue") {
                ButtonValue = $.request.parameters[i].value;
                responseBody = responseBody + "ButtonValue: " + ButtonValue;
                //break;
            } else if ($.request.parameters[i].name == "slctdStatus") {
                slctdStatus = $.request.parameters[i].value;
                responseBody = responseBody + "slctdStatus: " + slctdStatus;
                //break;
            }
        }
        ticketAttachJson.FileType = type;
        ticketAttachJson.FileData = contents;
        ticketAttachJson.FileName = fileName;
        ticketAttachJson.sessinUsrId = sessinUsrId;
        ticketAttachJson.stdSOPFileName = slctdSOPFileName;
        ticketAttachJson.stdSOPId = slctdSOPId;
        ticketAttachJson.SOPcmmnts = SOPcomments;
        ticketAttachJson.SOPName = SOPNameTF;
        ticketAttachJson.ExpirationDate = ExpirationDateTF;
        ticketAttachJson.ParentSOPName = ParentSOPNameTF;
        ticketAttachJson.Version = VersionTF;
        ticketAttachJson.ButtonValue = ButtonValue;
        ticketAttachJson.slctdStatus = slctdStatus;
    } catch (e) {
        throw "Failed to upload file: EXCEPTION=" + e.message;
    }
    return ticketAttachJson;
}
// this function is use to create uploaded file.
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var jsonObj = getFile();
    var buttvalue = $.request.parameters.get('ButtonValue');
    var schemaName = $.request.parameters.get('schemaName');
    var cdsName = $.request.parameters.get('cdsName');
    responseBody = responseBody + ' ButtonValue 7' + buttvalue;
    if (buttvalue == 'Revise') {
        var ReportProblemInserAttachObj = XSDS.$importEntity(schemaName, "" + cdsName + "SOP", {
            SOPAttachmentsID: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SOPAttachments\""
            }
        });
        var attachInsertObject = {};
        attachInsertObject.SOPName = jsonObj.SOPName;
        attachInsertObject.FileName = jsonObj.FileName;
        attachInsertObject.FileType = jsonObj.FileType;
        attachInsertObject.FileData = jsonObj.FileData;
        attachInsertObject.Comments = jsonObj.SOPcmmnts;
        attachInsertObject.Status = "Waiting For Review";
        attachInsertObject.CreatedBy = jsonObj.sessinUsrId;
        attachInsertObject.CreatedDate = new Date();
        attachInsertObject.UserID = jsonObj.sessinUsrId;
        attachInsertObject.ExpirationDate = new Date(jsonObj.ExpirationDate);
        attachInsertObject.ParentSOPName = jsonObj.ParentSOPName;
        attachInsertObject.Version = parseInt(jsonObj.Version);
        var newHistoryEntity = new ReportProblemInserAttachObj(attachInsertObject);
        newHistoryEntity.$save();
        // Attachments History table insert -- start
        var AttachHistoryObj = XSDS.$importEntity(schemaName, "" + cdsName + "SOPHistory", {
            SOPHistoryID: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SOPAttachmentsHistory\""
            }
        });
        var attachHisObject = {};
        attachHisObject.FileName = jsonObj.FileName;
        attachHisObject.FileType = jsonObj.FileType;
        attachHisObject.FileData = jsonObj.FileData;
        attachHisObject.Comments = jsonObj.SOPcmmnts;
        attachHisObject.Status = "Waiting For Review";
        attachHisObject.CreatedDate = newHistoryEntity.CreatedDate;
        attachHisObject.ModifiedDate = new Date();
        attachHisObject.UserID = jsonObj.sessinUsrId;
        attachHisObject.SOPID = newHistoryEntity.SOPAttachmentsID;
        var newHisEntity = new AttachHistoryObj(attachHisObject);
        newHisEntity.$save();
        if (jsonObj.stdSOPId != null && jsonObj.stdSOPId != '' && jsonObj.stdSOPId != undefined) {
            var SOPUpdateObject = ReportProblemInserAttachObj.$get({
                SOPAttachmentsID: parseInt(jsonObj.stdSOPId)
            });
            if (SOPUpdateObject.Status == 'Approved') {
                SOPUpdateObject.State = 'Obsolete';
                //SOPUpdateObject.$save();
            }
        }
        // Attachments History table insert -- end
        $.response.status = $.net.http.CREATED;
        responseBody = responseBody + JSON.stringify("File uploaded successfully. ");
        $.response.setBody(newHistoryEntity.SOPAttachmentsID);
    } else if (jsonObj.stdSOPId != null && jsonObj.stdSOPId != '' && jsonObj.stdSOPId != undefined) {
        var SOPObject = XSDS.$importEntity(schemaName, "" + cdsName + "SOP", {}, {
            $schemaName: schemaName
        });
        var SOPUpdateObject = SOPObject.$get({
            SOPAttachmentsID: parseInt(jsonObj.stdSOPId)
        });
        SOPUpdateObject.SOPName = jsonObj.SOPName;
        SOPUpdateObject.FileName = jsonObj.FileName;
        SOPUpdateObject.FileType = jsonObj.FileType;
        SOPUpdateObject.FileData = jsonObj.FileData;
        SOPUpdateObject.Comments = jsonObj.SOPcmmnts;
        SOPUpdateObject.Status = "Waiting For Review";
        SOPUpdateObject.CreatedBy = jsonObj.sessinUsrId;
        SOPUpdateObject.CreatedDate = new Date();
        SOPUpdateObject.UserID = jsonObj.sessinUsrId;
        SOPUpdateObject.ExpirationDate = new Date(jsonObj.ExpirationDate);
        SOPUpdateObject.ParentSOPName = jsonObj.ParentSOPName;
        SOPUpdateObject.Version = parseInt(jsonObj.Version);
        SOPUpdateObject.$save();
        // Attachments History table insert -- start
        var AttachHistoryObj = XSDS.$importEntity(schemaName, "" + cdsName + "SOPHistory", {
            SOPHistoryID: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SOPAttachmentsHistory\""
            }
        });
        var attachHisObject = {};
        attachHisObject.FileName = jsonObj.FileName;
        attachHisObject.FileType = jsonObj.FileType;
        attachHisObject.FileData = jsonObj.FileData;
        attachHisObject.Comments = jsonObj.SOPcmmnts;
        attachHisObject.Status = "Waiting For Review";
        //attachHisObject.CreatedDate = newHistoryEntity.CreatedDate;
        attachHisObject.ModifiedDate = new Date();
        attachHisObject.UserID = jsonObj.sessinUsrId;
        attachHisObject.SOPID = jsonObj.stdSOPId;
        var newHisEntity = new AttachHistoryObj(attachHisObject);
        newHisEntity.$save();
        // Attachments History table insert -- end
        $.response.status = $.net.http.CREATED;
        responseBody = responseBody + JSON.stringify("File uploaded successfully. ");
        //$.response.setBody(responseBody);
        $.response.setBody(SOPUpdateObject.SOPAttachmentsID);
        // $.response.setBody("Object Modified Successfully");
    } else {
        responseBody = responseBody + ' 1';
        var ReportProblemInserAttachObj = XSDS.$importEntity(schemaName, "" + cdsName + "SOP", {
            SOPAttachmentsID: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SOPAttachments\""
            }
        });
        var attachInsertObject = {};
        attachInsertObject.SOPName = jsonObj.SOPName;
        attachInsertObject.FileName = jsonObj.FileName;
        attachInsertObject.FileType = jsonObj.FileType;
        attachInsertObject.FileData = jsonObj.FileData;
        attachInsertObject.Comments = jsonObj.SOPcmmnts;
        attachInsertObject.Status = "Waiting For Review";
        attachInsertObject.CreatedBy = jsonObj.sessinUsrId;
        attachInsertObject.CreatedDate = new Date();
        attachInsertObject.UserID = jsonObj.sessinUsrId;
        //attachInsertObject.ExpirationDate = jsonObj.ExpirationDate;
        attachInsertObject.ExpirationDate = new Date(jsonObj.ExpirationDate);
        attachInsertObject.ParentSOPName = jsonObj.ParentSOPName;
        attachInsertObject.Version = parseInt(jsonObj.Version);
        responseBody = responseBody + ' 2';
        var newHistoryEntity = new ReportProblemInserAttachObj(attachInsertObject);
        responseBody = responseBody + ' 3jsonObj.SOPName: ' + jsonObj.SOPName + ' jsonObj.SOPcmmnts: ' + jsonObj.SOPcmmnts + ' jsonObj.sessinUsrId: ' + jsonObj.sessinUsrId + ' jsonObj.ParentSOPName: ' + jsonObj.ParentSOPName + ' jsonObj.Version: ' + jsonObj.Version;
        newHistoryEntity.$save();
        // Attachments History table insert -- start
        var AttachHistoryObj = XSDS.$importEntity(schemaName, "" + cdsName + "SOPHistory", {
            SOPHistoryID: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SOPAttachmentsHistory\""
            }
        });
        var attachHisObject = {};
        attachHisObject.FileName = jsonObj.FileName;
        attachHisObject.FileType = jsonObj.FileType;
        attachHisObject.FileData = jsonObj.FileData;
        attachHisObject.Comments = jsonObj.SOPcmmnts;
        attachHisObject.Status = "Waiting For Review";
        attachHisObject.CreatedDate = newHistoryEntity.CreatedDate;
        attachHisObject.ModifiedDate = new Date();
        attachHisObject.UserID = jsonObj.sessinUsrId;
        attachHisObject.SOPID = newHistoryEntity.SOPAttachmentsID;
        var newHisEntity = new AttachHistoryObj(attachHisObject);
        responseBody = responseBody + ' 4';
        newHisEntity.$save();
        if (jsonObj.stdSOPId != null && jsonObj.stdSOPId != '' && jsonObj.stdSOPId != undefined) {
            //var SOPObject = XSDS.$importEntity(schemaName, ""+cdsName+"SOP", {}, {$schemaName : schemaName});
            var SOPUpdateObject = ReportProblemInserAttachObj.$get({
                SOPAttachmentsID: parseInt(jsonObj.stdSOPId)
            });
            if (SOPUpdateObject.Status == 'Approved') {
                responseBody = responseBody + ' 5';
                SOPUpdateObject.State = 'Obsolete';
                responseBody = responseBody + ' 6';
                SOPUpdateObject.$save();
                responseBody = responseBody + ' 7';
            }
        }
        $.response.status = $.net.http.CREATED;
        responseBody = responseBody + JSON.stringify("File uploaded successfully. ");
        //$.response.setBody(responseBody);
        $.response.setBody(newHistoryEntity.SOPAttachmentsID);
    }
} catch (exception) {
    responseBody = responseBody + 'PARAMETER= 2 and Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}