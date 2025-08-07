// this function is use to get consumption log id.
var responseBody = "";
var schemaName = "";
var cdsName    = "";

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var ConsumptionLogForERPObject = XSDS.$importEntity(schemaName, cdsName+"ConsumptionLogForERP", {
    LogId: {
        $key: "\""+schemaName+"\".\""+schemaName+".sequence::ConsumptionLogId\""
    }
});
// this function is use to create consumption.
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        
        schemaName = viewData.schemaName;
        cdsName    = viewData.cdsName;
        
        for (var key in oJSONEntityData) {
            responseBody = responseBody + "1";
            if (oJSONEntityData[key] instanceof Object) {
                responseBody = responseBody + "2";
                var EntityObject1 = XSDS.$importEntity(schemaName, cdsName + oJSONEntityData[key].SubEntity, {}, {
                    $schemaName: schemaName
                });
                responseBody = responseBody + "3";
                var oEntity1 = EntityObject1.$get(oJSONEntityData[key].Key);
                oJSONEntityData[key] = oEntity1;
                responseBody = responseBody + "4";
            }
        }
        var EntityObject = XSDS.$importEntity(schemaName, cdsName +"ConsumptionRecord", {
            ConsumptionRecordKey: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::ConsumptionRecordId\""
            }
        });
        if (EntityObject !== undefined && EntityObject !== null) {
            var oEntity = null;
            oEntity = new EntityObject(oJSONEntityData);
            oEntity.$save();
        
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Object Created Successfully"));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}
