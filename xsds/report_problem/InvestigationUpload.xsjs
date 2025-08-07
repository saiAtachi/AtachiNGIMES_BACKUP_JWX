var responseBody = "";
var requType = "";
var ticktNum = "";
/*var schemaName =$.request.parameters.get("schemaName");
var cdsName	   =$.request.parameters.get("cdsName");*/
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
            var rcaNam = "";
            var TicketId = "";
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
                if ($.request.parameters[i].name == "rcaName") {
                    rcaNam = $.request.parameters[i].value;
                    responseBody = responseBody + "rcaName: " + rcaNam;
                    //break;
                } else if ($.request.parameters[i].name == "TickedId") {
                    TicketId = $.request.parameters[i].value;
                    responseBody = responseBody + "TicketId : " + TicketId;
                    //break;
                } else if ($.request.parameters[i].name === "schemaName") {
                    schemaName = $.request.parameters[i].value;
                    break;
                } else if ($.request.parameters[i].name === "cdsName") {
                    cdsName = $.request.parameters[i].value;
                    break;
                }
               
            }
            ticketAttachJson.FileType = type;
            ticketAttachJson.FileData = contents;
            ticketAttachJson.FileName = fileName;
            ticketAttachJson.RCAName = rcaNam;
            ticketAttachJson.TiktId = TicketId;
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
        responseBody = responseBody + 'test 7';
        var cdsName = jsonObj.cdsName;
        var schemaName = jsonObj.schemaName;
        var ReportProblemInserAttachObj = XSDS.$importEntity(schemaName, cdsName + "RcaAttachment", {
            AttachmentID: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::RcaAttachment\""
            }
        });
        var RcaFactorObject = XSDS.$importEntity(schemaName, cdsName + "RcaFactor", {}, {
            $schemaName: schemaName
        });
        responseBody = responseBody + 'test 4: ' + parseInt(jsonObj.TiktId);
        var attachInsertObject = {};
        attachInsertObject.TicketID = parseInt(jsonObj.TiktId);
        attachInsertObject.RcaName = RcaFactorObject.$get({
            Name: jsonObj.RCAName
        });
        attachInsertObject.Attachment = jsonObj.FileData;
        attachInsertObject.FileName = jsonObj.FileName;
        attachInsertObject.FileType = jsonObj.FileType;
        attachInsertObject.SessionUserId = 'RamanaTest';
        responseBody = responseBody + 'test 8';
        var newHistoryEntity = new ReportProblemInserAttachObj(attachInsertObject);
        newHistoryEntity.$save();
        $.response.status = $.net.http.CREATED;
        responseBody = responseBody + JSON.stringify("File uploaded successfully. ");
        $.response.setBody(responseBody);
    }
} catch (exception) {
    responseBody = responseBody + 'PARAMETER= 2 and Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}