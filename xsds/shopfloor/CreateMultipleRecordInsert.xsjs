$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var arr = [];
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var OrderItemObject = XSDS.$importEntity(schemaName, cdsName + "OrderItem", {}, {
            $schemaName: schemaName
        });
        if (OrderItemObject != undefined) {
            for (var i = 0; i < 6; i++) {
                var createlotContents = {};
                createlotContents.OrderItemKey = i;
                createlotContents.OrderItemNumber = "OrderItemNumber" + 1;
                createlotContents.Description = "Sample";
                arr[arr.length] = new OrderItemObject(createlotContents);
            }
            OrderItemObject.$saveAll(arr);
            var updateOrder = OrderItemObject.$findAll({
                OrderItemNumber: 'OrderItemNumber1'
            });
            var arr1 = [];
            for (var j = 0; j < updateOrder.length; j++) {
                updateOrder[j].Description = "Test";
                arr1[arr1.length] = updateOrder[j];
            }
            OrderItemObject.$saveAll(arr1);
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Multiple Record Created" + arr));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}