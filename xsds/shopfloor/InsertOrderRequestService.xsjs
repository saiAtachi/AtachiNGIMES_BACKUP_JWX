var responseBody = "";
var appReqFrom = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body 				= $.request.body;
    var viewData 			= JSON.parse(body.asString());
    var schemaName 			= viewData.schemaName;
    var cdsName 			= viewData.cdsName;
    var PlanOrderNumber 	= viewData.PlanOrderNumber;
    var WorkOrderNumber 	= viewData.WorkOrderNumber;
    var LOTNumber 			= viewData.LOTNumber;
    var Quantity 			= viewData.Quantity;
    var Size 				= viewData.Size;
    
    var OrderRequestInsertObject = XSDS.$importEntity(schemaName, cdsName+"OrderRequest", {
        OrderRequestKey: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::Order_RequestId\""
        }
    });
    var requestInsertObject = {};
    requestInsertObject.PlanOrderNumber = PlanOrderNumber;
    requestInsertObject.WorkOrderNumber = WorkOrderNumber;
    requestInsertObject.LotNumber = LOTNumber;
    requestInsertObject.Quantity = Quantity;
    requestInsertObject.Size = Size;
    requestInsertObject.Status = "Received"
    var newRequestEntity = new OrderRequestInsertObject(requestInsertObject);
    newRequestEntity.$save();
    $.response.status = $.net.http.CREATED;
    $.response.setBody(JSON.stringify(newRequestEntity.OrderRequestKey));
    //$.response.setBody(temp_resp);	
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}