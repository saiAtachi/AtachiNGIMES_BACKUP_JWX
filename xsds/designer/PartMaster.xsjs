var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var PartMasterObject = XSDS.$importEntity(schemaName, cdsName+"PartMaster", {
            PartMasterKey: {
                $key:"\"" + schemaName + "\".\"" + schemaName + ".sequence::PartMaster\""
            }
        });
        
        
        if (PartMasterObject !== undefined && PartMasterObject !== null) {
            var entityObject = new PartMasterObject(oJSONEntityData);
            entityObject.$save();
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(JSON.stringify("Invalid Entity Name=" + PartMasterObject));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}