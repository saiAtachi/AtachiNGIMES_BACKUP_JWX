var responseBody = "";
var dd = {
    "logType": "Hold",
    "JSONEntityData": {
        "HoldTime": "2015-03-31T15:34:41.438Z",
        "HoldReasonCode": "Hold",
        "HoldQty": 5,
        "HoldUser": "admin1"
    },
    "LogKeyData": {
        "UnitKey": {
            "UnitKey": 10000089
        },
        "ReleaseReasonCode": null
    },
    "UnitKeyData": {
        "UnitKey": 10000089
    },
    "ContextKeyData": {
        "ContextId": "10000018"
    }
};
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData 			= JSON.parse(body.asString());
        var schemaName 			= viewData.schemaName;
        var cdsName 			= viewData.cdsName;
        var oJSONEntityData 	= viewData.JSONEntityData;
        var logKey 				= viewData.LogKeyData;
        var unitKey 			= viewData.UnitKeyData;
        var contextKey 			= viewData.ContextKeyData;
        var logType 			= viewData.logType;
        var UnitHoldReleaseLog = XSDS.$importEntity(schemaName,cdsName+"UnitHoldReleaseLog", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::HoldReleaseLogId\""
            }
        });
        var ContextObject = XSDS.$importEntity(schemaName, cdsName+"Context", {}, {
            $schemaName: schemaName
        });
        var UnitObject = XSDS.$importEntity(schemaName, cdsName+"Unit", {}, {
            $schemaName: schemaName
        });
        if (UnitHoldReleaseLog !== undefined && UnitHoldReleaseLog !== null) {
            var logObj = UnitHoldReleaseLog.$find(logKey);
            var unitObj = UnitObject.$find(unitKey);
            var contextObj = ContextObject.$find(contextKey);
            if (logType == 'Hold') {
                if (logObj === null) {
                    if (unitObj !== null && contextObj !== null) {
                        logObj = new UnitHoldReleaseLog(oJSONEntityData);
                        logObj.UnitKey = unitObj;
                        logObj.HoldContext = contextObj;
                        logObj.$save();
                        responseBody = 'Unit Hold Log was created';
                    } else {
                        responseBody = 'Either Unit =' + unitKeyParam + 'Context =' + contextIdParam + 'is null';
                    }
                } else {
                    responseBody = 'Unit Hold Log was not created,Since this unit already in Hold';
                }
            } else {
                if (logObj !== null) {
                    logObj.ReleaseTime = oJSONEntityData.ReleaseTime;
                    logObj.ReleaseUser = oJSONEntityData.ReleaseUser;
                    logObj.ReleaseReasonCode = oJSONEntityData.ReleaseReasonCode;
                    logObj.ReleaseQty = oJSONEntityData.ReleaseQty;
                    logObj.ReleaseContext = contextObj;
                    logObj.$save();
                    responseBody = 'Unit Release Log was created';
                } else {
                    responseBody = 'Unit Release Log was not created,Since this unit not in Hold';
                }
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(responseBody));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name");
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