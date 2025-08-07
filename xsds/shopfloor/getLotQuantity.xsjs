$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
	var body = $.request.body;
	if(body !== undefined) {
	var viewData 		= JSON.parse(body.asString());
    var schemaName 		= viewData.schemaName;
    var cdsName 		= viewData.cdsName;
    var processID = $.request.parameters.get('pId');
    if (processID !== "") {
        var lotQty = "";
        var workOrderApprovalStatus = XSDS.$importEntity(schemaName, cdsName+"WorkOrderApprovalStatus", {}, {
            $schemaName: schemaName
        });
        //var lotQtyRec = workOrderApprovalStatus.$query().$where(workOrderApprovalStatus.PlannedOrderNumber.PlanOrderNumber.$eq(processID)).$execute();
        var lotQtyRec = workOrderApprovalStatus.$query().$where(workOrderApprovalStatus.OrderNumber.$eq(processID)).$execute();
        for (var i = 0; i < lotQtyRec.length; i++) {
            lotQty = lotQtyRec[i].LotQuantity;
        }
        $.response.setBody(lotQty);
    } else {
        $.response.setBody("processID null");
    }
	} else {
	    $.response.status = $.net.http.BAD_REQUEST;
	    $.response.setBody("JSON Input format error or invalid input parameter ");
	}
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody("in catch:" + responseBody);
} finally {}