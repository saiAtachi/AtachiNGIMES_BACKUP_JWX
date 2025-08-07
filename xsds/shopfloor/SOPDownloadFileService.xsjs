var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var fileId = $.request.parameters.get('slctdIdVar');
    var entity = $.request.parameters.get('Entity');
    var SessionUser = $.request.parameters.get('SessionUserId');
    var schemaName = $.request.parameters.get('schemaName');
    var cdsName = $.request.parameters.get('cdsName');
    var sEntityName = entity;
    var keyData = {
        SOPAttachmentsID: fileId
    };
    if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
            $schemaName: schemaName
        });
        var oEntity = EntityObject.$get(keyData);
        if (oEntity !== null) {
            var fileName = oEntity.FileName.trim();
            //var fileArr = fileName.split(".");
            fileName = fileName.replace(/ /g, "_");
            if (oEntity.Attachment !== null) {
                if (oEntity.FileType === "image/jpeg") {
                    $.response.headers.set("Content-Disposition", "Content-Disposition: attachment;  filename=" + fileName);
                    $.response.contentType = 'image/jpg';
                    $.response.setBody(oEntity.FileData);
                    $.response.status = $.net.http.OK;
                } else {
                    $.response.headers.set("Content-Disposition", "Content-Disposition: attachment;  filename=" + fileName);
                    $.response.contentType = 'application/vnd.ms-word';
                    $.response.setBody(oEntity.FileData);
                    $.response.status = $.net.http.OK;
                    var AttachHistoryObj = XSDS.$importEntity(schemaName, "" + cdsName + "SOPDownloadHistory", {
                        SOPDownloadHistoryID: {
                            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SOPAttachmentsDownloadHistory\""
                        }
                    });
                    var attachHisObject = {};
                    attachHisObject.FileName = oEntity.FileName.trim();
                    attachHisObject.FileType = oEntity.FileType;
                    attachHisObject.FileData = oEntity.FileData;
                    attachHisObject.DownloadedDate = new Date();
                    attachHisObject.DownloadedBy = SessionUser;
                    attachHisObject.SOPID = fileId;
                    var newHisEntity = new AttachHistoryObj(attachHisObject);
                    newHisEntity.$save();
                }
            } else {
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("File not found"));
            }
        } else {
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Workinstruction is null"));
        }
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}