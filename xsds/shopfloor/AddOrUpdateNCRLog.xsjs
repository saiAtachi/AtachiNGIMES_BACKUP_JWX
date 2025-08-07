var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var unitKey = viewData.UnitKeyData;
        var contextKey = viewData.ContextKeyData;
        var dcsName = viewData.DcsName;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var NCRLog = XSDS.$importEntity(schemaName, cdsName + "NCRLog", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::NCRLogId\""
            }
        });
        var ContextObject = XSDS.$importEntity(schemaName, cdsName + "Context", {}, {
            $schemaName: schemaName
        });
        var UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {}, {
            $schemaName: schemaName
        });
        var DCSObject = XSDS.$importEntity(schemaName, cdsName + "DataCollectionSet", {}, {
            $schemaName: schemaName
        });
        if (oJSONEntityData.Status === "OPEN") {
            var unitObj = UnitObject.$find(unitKey);
            var contextObj = ContextObject.$find(contextKey);
            var dcsObj = DCSObject.$get({
                DcsName: dcsName
            });
            if (unitObj !== null && contextObj !== null) {
                oJSONEntityData.OpenedAt = new Date();
                var logObj = new NCRLog(oJSONEntityData);
                logObj.UnitObj = unitObj;
                logObj.OpenedContextObj = contextObj;
                logObj.DCSObj = dcsObj;
                logObj.$save();
                responseBody = 'NCR Log Created for DCS ' + dcsName;
            } else {
                responseBody = 'Either Unit =' + unitKeyParam + 'Context =' + contextIdParam + 'is null';
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(responseBody));
        } else {
            var contextCloseObj = ContextObject.$find(contextKey);
            if (contextCloseObj !== null) {
                var ncrCloseObj = NCRLog.$get({
                    SequenceId: oJSONEntityData.SequenceIdValue
                });
                ncrCloseObj.ClosedAt = new Date();
                ncrCloseObj.ClosedContextObj = contextCloseObj;
                ncrCloseObj.Status = oJSONEntityData.Status;
                ncrCloseObj.$save();
                responseBody = 'NCR Closed Successfully.';
            } else {
                responseBody = 'Context Object not found for ' + contextIdParam;
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(responseBody));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Name is null or empty");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}