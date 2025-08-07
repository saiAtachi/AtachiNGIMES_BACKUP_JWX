// this function is use to download file.
var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var bmrItmName = $.request.parameters.get('BmrItemName');
    var schemaName = $.request.parameters.get('schemaName');
    var cdsName = $.request.parameters.get('cdsName');
    var sEntityName = "BmrItem";
    var keyData = {
        BmrItemName: bmrItmName
    };
    if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
            $schemaName: schemaName
        });
        var oEntity = EntityObject.$get(keyData);
        if (oEntity !== null) {
            var fileName = oEntity.FileName1.trim();
            fileName = fileName.replace(/ /g, "_");
            if (oEntity.FileData1 !== null) {
                if (oEntity.FileType1 === "image/jpeg") {
                    $.response.headers.set("Content-Disposition", "Content-Disposition: attachment;  filename=" + fileName);
                    $.response.contentType = 'image/jpg';
                    $.response.setBody(oEntity.FileData1);
                    $.response.status = $.net.http.OK;
                } else {
                    $.response.headers.set("Content-Disposition", "Content-Disposition: attachment; filename=" + fileName);
                    $.response.contentType = oEntity.FileType1;
                    $.response.setBody(oEntity.FileData1);
                    $.response.status = $.net.http.OK;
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