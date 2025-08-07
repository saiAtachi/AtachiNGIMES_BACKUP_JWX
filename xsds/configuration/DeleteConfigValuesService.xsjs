var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var keyData = viewData.KeyData;
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntity = EntityObject.$findAll(keyData);
                if (oEntity !== null) {
                    for (var index = 0; index < oEntity.length; index++) {
                        var entity = EntityObject.$get(oEntity[index]);
                        entity.$discard();
                    }
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Object Deleted Successfully"));
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Object Not Exist"));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name");
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Name is null or empty");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}