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
        var Deviation = XSDS.$importEntity(schemaName, cdsName + "Deviation", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::DeviationId\""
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
                var logObj = new Deviation(oJSONEntityData);
                logObj.UnitObj = unitObj;
                logObj.OpenedContextObj = contextObj;
                logObj.DataSource = viewData.SourceName;
                logObj.DataSourceName = viewData.DcsName;
                logObj.LowerLimit = viewData.LowerLimit;
                logObj.UpperLimit = viewData.UpperLimit;
                logObj.Deviation = viewData.Deviation;
                logObj.Comments = viewData.Comments;
                logObj.OperationName = viewData.OperationName;
                logObj.UserName = viewData.UserName;
                logObj.$save();
                responseBody = 'deviation Log Created for DCS ' + dcsName;
            } else {
                responseBody = 'Either Unit =' + unitKeyParam + 'Context =' + contextIdParam + 'is null';
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(responseBody));
        } else {
            var contextCloseObj = ContextObject.$find(contextKey);
            if (contextCloseObj !== null) {
                var deviationCloseObj = Deviation.$get({
                    SequenceId: oJSONEntityData.SequenceIdValue
                });
                deviationCloseObj.ClosedAt = new Date();
                deviationCloseObj.ClosedContextObj = contextCloseObj;
                deviationCloseObj.Status = oJSONEntityData.Status;
                deviationCloseObj.$save();
                responseBody = 'deviation Closed Successfully.';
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