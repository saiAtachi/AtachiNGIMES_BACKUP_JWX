var responseBody = "";
var requType = "";
var ticktNum = "";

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
function getFile() {
        var ticketAttachJson = {};
        try {
            var contents = null;
            var fileName = "";
            var type = "";
            var sessinUsrId = "";
            var schemaName = "";
            var cdsName = "";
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
                } else if ($.request.parameters[i].name == "reqType") {
                    requType = $.request.parameters[i].value;
                    responseBody = responseBody + "requType : " + requType;
                    //break;
                } else if ($.request.parameters[i].name == "ticketNum") {
                    ticktNum = $.request.parameters[i].value;
                    responseBody = responseBody + "ticktNum: " + ticktNum;
                    //break;
                }
                else  if ($.request.parameters[i].name === "schemaName") {
                	schemaName = $.request.parameters[i].value;
                    break;
                }
                else if ($.request.parameters[i].name === "cdsName") {
                	cdsName = $.request.parameters[i].value;
                    break;
                }
            }
            ticketAttachJson.FileType = type;
            ticketAttachJson.FileData = contents;
            ticketAttachJson.FileName = fileName;
            ticketAttachJson.sessinUsrId = sessinUsrId;
            ticketAttachJson.requType = requType;
            ticketAttachJson.ticktNum = ticktNum;
            ticketAttachJson.cdsName = cdsName;
            ticketAttachJson.schemaName = schemaName;
        } catch (e) {
            throw "Failed to upload file: EXCEPTION=" + e.message;
        }
        return ticketAttachJson;
    }
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var jsonObj = getFile();
    if (jsonObj.FileName !== "") {
    	var cdsName = jsonObj.cdsName;
        var schemaName = jsonObj.schemaName;
        if (requType != null && requType != '' && requType != undefined) {
            var ReportProblemInsertObject = XSDS.$importEntity(schemaName, cdsName+"TicketDetails", {
                TicketID: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemTicketID\""
                }
            });
            var AttachInsertObject = XSDS.$importEntity(schemaName, cdsName+"Attachments", {
                AttachmentID: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemAttachments\""
                }
            });
            var attachInsertObject = {};
            attachInsertObject.TicketIDKey = ReportProblemInsertObject.$get({
                TicketID: ticktNum
            });
            responseBody = responseBody + "attachInsertObject.Attachment : " + jsonObj.sessinUsrId;
            attachInsertObject.Attachment = jsonObj.FileData;
            attachInsertObject.FileName = jsonObj.FileName;
            attachInsertObject.FileType = jsonObj.FileType;
            attachInsertObject.SessionUserId = jsonObj.sessinUsrId;
            var newHistoryEntity = new AttachInsertObject(attachInsertObject);
            responseBody = responseBody + "attachInsertObject1 : " + attachInsertObject;
            newHistoryEntity.$save();
            $.response.status = $.net.http.CREATED;
            responseBody = responseBody + JSON.stringify("File uploaded successfully. ");
            $.response.setBody(responseBody);
        } else {
            var ReportProblemInserAttachObj = XSDS.$importEntity(schemaName, cdsName+"TempAttachments", {
                AttachmentID: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemTempAttachments\""
                }
            });
            var attachInsertObject = {};
            attachInsertObject.Attachment = jsonObj.FileData;
            attachInsertObject.FileName = jsonObj.FileName;
            attachInsertObject.FileType = jsonObj.FileType;
            attachInsertObject.SessionUserId = jsonObj.sessinUsrId;
            var newHistoryEntity = new ReportProblemInserAttachObj(attachInsertObject);
            newHistoryEntity.$save();
            $.response.status = $.net.http.CREATED;
            responseBody = responseBody + JSON.stringify("File uploaded successfully. ");
            $.response.setBody(responseBody);
        }
    }
} catch (exception) {
    responseBody = responseBody + 'PARAMETER= 2 and Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}