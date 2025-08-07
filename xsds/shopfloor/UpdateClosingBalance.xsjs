var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var moldNumber = oJSONEntityData.MoldNumber;
        var moldName = oJSONEntityData.MoldName;
        var moldSize = oJSONEntityData.MoldSize;
        var closingbalance = oJSONEntityData.ClosingBalance;
        var MoldInventoryObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "MoldInventory", {}, {
            $schemaName: viewData.schemaName
        });
        oJSONEntityData.Date = new Date();
        var todayDate = new Date().getDate();
        var todayMonth = new Date().getMonth() + 1;
        var todayYear = new Date().getFullYear();
        var formtdDate = todayDate + '/' + todayMonth + '/' + todayYear;
        responseBody = formtdDate;
        var oEntityObj = MoldInventoryObject.$find({
            MoldSize: oJSONEntityData.MoldSize,
            Today: formtdDate
        });
        //var oEntityObj = MoldInventoryObject.$get({MoldName:moldName});
        if (oEntityObj != null && oEntityObj != undefined) {
            responseBody = responseBody + '1122===>';
            if (oEntityObj.ClosingBalance != null && oEntityObj.ClosingBalance != '' && oEntityObj.ClosingBalance != undefined && parseInt(oEntityObj.ClosingBalance) > 0) {
                oEntityObj.ClosingBalance = parseInt(oEntityObj.ClosingBalance) - parseInt(oJSONEntityData.ClosingBalance);
            } else {
                oEntityObj.ClosingBalance = parseInt(oEntityObj.ClosingBalance) - parseInt(oJSONEntityData.ClosingBalance);
            }
            oEntityObj.$save();
        } else {
            responseBody = responseBody + 'else 1122===>';
			var oEntityObjTest = MoldInventoryObject.$query().$where(
					MoldInventoryObject.MoldSize.$eq(oJSONEntityData.MoldSize))
					.$order({
						$by : MoldInventoryObject.Date,
						$desc : true
					}).$execute();
			var oEntityObj1 = MoldInventoryObject.$get({MoldSize:oJSONEntityData.MoldSize,Today:oEntityObjTest[0].Today});	
			if(oEntityObj1!=null){
				oEntityObj1.ClosingBalance = parseInt(oEntityObj1.ClosingBalance)-parseInt(oJSONEntityData.ClosingBalance);
                responseBody = responseBody +"ClosingBalance Hari"+oEntityObj1.ClosingBalance;
			}
			else {
				
			}
			oEntityObj1.$save();
			
		}
        $.response.status = $.net.http.OK;
        $.response.setBody(JSON.stringify("Mold Updated Successfully " + responseBody));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message + moldNumber + moldName + moldSize + uom + Receipts + poNumber + vendor + receivedate + oJSONEntityData.ClosingBalance + oJSONEntityData.OpeningBalance;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}