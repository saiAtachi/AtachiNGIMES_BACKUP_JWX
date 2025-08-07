var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    /*
     * var body = $.request.body; var viewData = JSON.parse(body.asString());
     *
     * var sEntityName = viewData.EntityName; var keyData = viewData.KeyData;
     */
	/*var body 		= $.request.body; 
	var viewData 	= JSON.parse(body.asString());
	var schemaName 	= viewData.schemaName;
    var cdsName 	= viewData.cdsName;*/
    
    var schemaName =$.request.parameters.get("schemaName");
	var cdsName	   =$.request.parameters.get("cdsName");
    
    var workInsName = $.request.parameters.get('UnitStatusKey');
    var sEntityName = "UnitImages";
    var keyData = {
        UnitStatusKey: workInsName
    };
    if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
            $schemaName: schemaName
        });
        var oEntity = EntityObject.$find(keyData);
        if (oEntity !== null) {
            var fileName = oEntity.FileName.trim();
            fileName = fileName.replace(/ /g, "_");
            if (oEntity.FileData !== null) {
                if (oEntity.FileType === "image/jpeg") {
                    $.response.headers.set("Content-Disposition", "Content-Disposition: attachment;  filename=" + fileName);
                    $.response.contentType = 'image/jpg';
                    $.response.setBody(oEntity.FileData);
                    $.response.status = $.net.http.OK;
                } else {
                    $.response.headers.set("Content-Disposition", "Content-Disposition: attachment; filename=" + fileName);
                    $.response.contentType = oEntity.FileType;
                    $.response.setBody(oEntity.FileData);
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