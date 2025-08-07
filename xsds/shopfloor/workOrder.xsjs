var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        var OrderkeyObject = XSDS.$importEntity(viewData.schemaName, "" + viewData.cdsName + "Orders", {
            OrderKey: {
                $key: "\"" + viewData.schemaName + "\".\"" + viewData.schemaName + ".sequence::OrderKeyId\""
            }
        });
        var customerObject = XSDS.$importEntity(viewData.schemaName, "" + viewData.cdsName + "Customer");
        var customerNameobj = customerObject.$find({
            CustomerName: oJSONEntityData.CustomerKey,
            AddressType: oJSONEntityData.AddressType
        });
        var entityObject = {};
        if (OrderkeyObject !== null && OrderkeyObject !== undefined) {
            var oEntity = OrderkeyObject.$get(keyData);
            if (oEntity === null) {
                entityObject.OrderNumber = oJSONEntityData.OrderNumber;
                entityObject.ERPOrderNumber = oJSONEntityData.ERPOrderNumber;
                entityObject.CustomerKey = customerNameobj;
                entityObject.Quantity = oJSONEntityData.Quantity;
                entityObject.PlannedCompletionDate = oJSONEntityData.PlannedCompletionDate;
                entityObject.DeliveryDate = oJSONEntityData.DeliveryDate;
                oEntity = new OrderkeyObject(entityObject);
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Manufacuring Order created Successfully"));
            } else {
                entityObject.OrderNumber = oJSONEntityData.OrderNumber;
                entityObject.ERPOrderNumber = oJSONEntityData.ERPOrderNumber;
                entityObject.CustomerKey = customerNameobj;
                entityObject.Quantity = oJSONEntityData.Quantity;
                entityObject.PlannedCompletionDate = oJSONEntityData.PlannedCompletionDate;
                entityObject.DeliveryDate = oJSONEntityData.DeliveryDate;
                var newEntity = new OrderkeyObject(entityObject);
                newEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Manufacuring Order created Successfully"));
            }
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name=" + OrderkeyObject);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}