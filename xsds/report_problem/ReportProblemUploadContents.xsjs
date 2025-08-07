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
            var i;
            var cumulatedBody = "";
            for (i = 0; i < $.request.entities.length; i++) {
                fileName = isFileUploaderEntity($.request.entities[i]);
                if (fileName !== null && fileName !== undefined) {
                   
                    if ($.request.entities[i].body) {
                        cumulatedBody = cumulatedBody + $.request.entities[i].body.asString();
                    }
                }
            }
            if (fileName !== null && fileName !== undefined) ticketAttachJson.fileName = fileName;
            ticketAttachJson.FileType = $.request.entities[0].contentType;;
            ticketAttachJson.FileData = cumulatedBody;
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
        $.response.status = $.net.http.CREATED;
        responseBody = responseBody + JSON.stringify("File uploaded successfully. ");
        $.response.setBody(JSON.stringify(jsonObj));
    }
} catch (exception) {
    responseBody = responseBody + 'PARAMETER= 2 and Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}