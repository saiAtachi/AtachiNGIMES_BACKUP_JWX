var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 			= viewData.schemaName;
        var cdsName 			= viewData.cdsName;
        
        var MoldInventoryObject = XSDS.$importEntity(schemaName, cdsName+"MoldInventory", {}, {
            $schemaName: schemaName
        });
        var MoldReceiptsObject = XSDS.$importEntity(schemaName, cdsName+"Receipts", {}, {
            $schemaName: schemaName
        });
        
        var oJSONEntityData = viewData.JSONEntityData;
        var moldName = oJSONEntityData.MoldName;
        var moldSize = oJSONEntityData.MoldSize;
        var uom = oJSONEntityData.UOM;
        var Receipts = oJSONEntityData.Receipts;
        var poNumber = oJSONEntityData.PONumber;
        var vendor = oJSONEntityData.Vendor;
        oJSONEntityData.Date = new Date();
        var todayDate = new Date().getDate();
        var todayMonth = new Date().getMonth() + 1;
        var todayYear = new Date().getFullYear();
        var formtdDate = todayDate + '/' + todayMonth + '/' + todayYear;
        var InventoryObject = {};
        InventoryObject.MoldName = moldName;
        InventoryObject.MoldSize = moldSize;
        InventoryObject.UOM = uom;
        InventoryObject.Date = new Date();
        InventoryObject.PONumber = poNumber;
        InventoryObject.Today = formtdDate;
        var oEntityObj = MoldInventoryObject.$get({
            MoldSize: moldSize,
            Today: formtdDate
        });
        if (oEntityObj != null && oEntityObj != undefined) {
            responseBody = responseBody + '1122===>';
            if (oEntityObj.ClosingBalance != null && oEntityObj.ClosingBalance != '' && oEntityObj.ClosingBalance != undefined && parseInt(oEntityObj.ClosingBalance) > 0) {
                oEntityObj.ClosingBalance = parseInt(oEntityObj.ClosingBalance) + parseInt(Receipts);
                oEntityObj.Date = new Date();
            } else {
                oEntityObj.ClosingBalance = parseInt(Receipts);
            }
            oEntityObj.$save();
        } else {
			responseBody = responseBody + 'else 1122===>';
			var oEntityObjMoldSize = MoldInventoryObject.$find({MoldSize:moldSize});
			if(oEntityObjMoldSize != null) { 
			var oEntityObj1 = MoldInventoryObject.$query().$where(
					MoldInventoryObject.MoldSize.$eq(InventoryObject.MoldSize))
					.$order({
						$by : MoldInventoryObject.Date,
						$desc : true
					}).$execute();
			if(oEntityObj1.length > 0 && oEntityObj1[0] !== undefined){
				
				InventoryObject.OpeningBalance = oEntityObj1[0].ClosingBalance;
				InventoryObject.ClosingBalance=parseInt(oEntityObj1[0].ClosingBalance)+parseInt(Receipts);
				responseBody = responseBody + 'else 1122===>'+'ClosingBalance '+oEntityObj1[0].ClosingBalance;
				var entityReceiptsObj1 = new MoldInventoryObject(InventoryObject);
				entityReceiptsObj1.$save();
			}
            
			}
			else {
				InventoryObject.ClosingBalance =Receipts;
				InventoryObject.OpeningBalance =Receipts;
			
				var entityReceiptsObj1 = new MoldInventoryObject(InventoryObject);
				entityReceiptsObj1.$save();
				
			}
			
		}
        $.response.status = $.net.http.OK;
        $.response.setBody(JSON.stringify("Mold Received Successfully " + responseBody));
        var entityReceiptsObj = new MoldReceiptsObject(oJSONEntityData);
        entityReceiptsObj.$save();
        $.response.status = $.net.http.OK;
        $.response.setBody(JSON.stringify("Mold Received Successfully"));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message + moldNumber + moldName + moldSize + uom + Receipts + poNumber + vendor + receivedate + oJSONEntityData.ClosingBalance + oJSONEntityData.OpeningBalance;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}