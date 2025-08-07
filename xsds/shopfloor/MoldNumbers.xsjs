var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 			= viewData.schemaName;
        var cdsName 			= viewData.cdsName;
        
        var MoldNumbersObject = XSDS.$importEntity(schemaName, cdsName+"MoldNumbers", {
            MoldRequestID: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::MoldRequestId\""
            }
        });
        var MoldNumbersHistoryObject = XSDS.$importEntity(schemaName, cdsName+"MoldNumbersHistory", {
            MoldRequestHistoryID: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::MoldRequestHistoryId\""
            }
        });
        
        var oJSONEntityData = viewData.JSONEntityData;
        var MoldSize = oJSONEntityData.MoldSize;
        var MoldNumber = oJSONEntityData.MoldNumber;
        var Status = oJSONEntityData.Status;
        var SessionUserId = oJSONEntityData.SessionUserId;
        var MoldNumberObject = {};
        MoldNumberObject.MoldSize = MoldSize;
        MoldNumberObject.MoldNumber = MoldNumber;
        MoldNumberObject.Status = Status;
        MoldNumberObject.SessionUserId = SessionUserId;
        MoldNumberObject.Date = new Date();
        var entitymoldsObj1 = new MoldNumbersObject(MoldNumberObject);
        entitymoldsObj1.$save();
        var entitymoldsHistoryObj = new MoldNumbersHistoryObject(MoldNumberObject);
        entitymoldsHistoryObj.$save();
        $.response.status = $.net.http.OK;
        $.response.setBody(JSON.stringify("Mold Numbers inserted Successfully"));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message + moldNumber + moldName + moldSize + uom + Receipts + poNumber + vendor + receivedate + oJSONEntityData.ClosingBalance + oJSONEntityData.OpeningBalance;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}