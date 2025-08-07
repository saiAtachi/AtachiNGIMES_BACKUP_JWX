// this function is use to create context.
var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var action = viewData.Action;
        var oJSONEntityData = viewData.JSONEntityData;
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
        if (oJSONEntityData !== undefined && oJSONEntityData !== null && oJSONEntityData !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"Context", {
                ContextId: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::CreateContextId\""
                }
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var entityObject = new EntityObject(oJSONEntityData);
                entityObject.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(entityObject.ContextId);
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Key is null or empty=");
        }
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}