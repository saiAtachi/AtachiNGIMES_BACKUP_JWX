var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 			= viewData.schemaName;
        var cdsName 			= viewData.cdsName;
       
	    var MoldInventoryObject = XSDS.$importEntity(schemaName, cdsName+"MoldInventoryHistory", {
	        InventoryRequestId: {
	            $key: "\""+schemaName+"\".\""+schemaName+".sequence::InventoryRequestId\""
	        }
	    });
	    var MoldNumberObject = XSDS.$importEntity(schemaName, cdsName+"MoldNumbers", {}, {
	        $schemaName: schemaName
	    });
	    var OrderObject = XSDS.$importEntity(schemaName, cdsName+"OrderRequest", {}, {
	        $schemaName: schemaName
	    });
        
        var oJSONEntityData = viewData.JSONEntityData;
        var LOTNumber = oJSONEntityData.LOTNumber;
        var PONumber = oJSONEntityData.PONumber;
        var WorkOrderNumber = oJSONEntityData.WorkOrderNumber;
        var MoldSize = oJSONEntityData.MoldSize;
        var Quantity = oJSONEntityData.Quantity;
        var MoldStatus = oJSONEntityData.MoldStatus;
        var MoldNumber = oJSONEntityData.MoldNumber;
        var sessionUserId = oJSONEntityData.sessionUserId;
        oJSONEntityData.Date = new Date();
        var todayDate = new Date().getDate();
        var todayMonth = new Date().getMonth();
        var todayYear = new Date().getFullYear();
        var formtdDate = todayDate + '/' + todayMonth + '/' + todayYear;
        var InventoryObject = {};
        InventoryObject.LOTNumber = LOTNumber;
        InventoryObject.PONumber = PONumber;
        InventoryObject.WorkOrderNumber = WorkOrderNumber;
        InventoryObject.MoldSize = MoldSize;
        InventoryObject.Date = new Date();
        InventoryObject.MoldStatus = MoldStatus;
        InventoryObject.MoldNumber = MoldNumber;
        InventoryObject.Quantity = Quantity;
        InventoryObject.SessionUserId = sessionUserId;
        var entityReceiptsObj1 = new MoldInventoryObject(InventoryObject);
        entityReceiptsObj1.$save();
        var oEntityObj = MoldNumberObject.$find({
            MoldNumber: MoldNumber,
            MoldSize: MoldSize
        });
        if (oEntityObj != null && oEntityObj != undefined) {
            oEntityObj.Status = 'ISSUED'
            oEntityObj.$save();
        } else {}
        var oEntityOrderObj = OrderObject.$find({
            LotNumber: LOTNumber
        });
        if (oEntityOrderObj != null && oEntityOrderObj != undefined) {
            oEntityOrderObj.Status = 'ISSUED'
            oEntityOrderObj.$save();
        } else {}
        var MoldNumbersHistoryObject = XSDS.$importEntity(schemaName, cdsName+"MoldNumbersHistory", {
            MoldRequestHistoryID: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::MoldRequestHistoryId\""
            }
        });
        var moldsize = oJSONEntityData.MoldSize;
        var moldnumber = oJSONEntityData.MoldNumber;
        var sessionId = oJSONEntityData.sessionUserId;
        var MoldNumberHistoryObjectData = {};
        MoldNumberHistoryObjectData.MoldSize = moldsize;
        MoldNumberHistoryObjectData.MoldNumber = moldnumber;
        MoldNumberHistoryObjectData.Status = "ISSUED";
        MoldNumberHistoryObjectData.SessionUserId = sessionId;
        MoldNumberHistoryObjectData.Date = new Date();
        var entityMoldHistoryObj = new MoldNumbersHistoryObject(MoldNumberHistoryObjectData);
        entityMoldHistoryObj.$save();
        $.response.status = $.net.http.OK;
        $.response.setBody(JSON.stringify("Mold Numbers  History inserted Successfully "));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message + moldNumber + moldName + moldSize + uom + Receipts + poNumber + vendor + receivedate + oJSONEntityData.ClosingBalance + oJSONEntityData.OpeningBalance;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}