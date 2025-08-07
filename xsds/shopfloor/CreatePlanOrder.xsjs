$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var PartObject = "";
var FactoryObject = "";
var PlanObject = "";
var CustomerObject = "";
var DeletedPlanObject = "";
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        PartObject = XSDS.$importEntity(schemaName, cdsName + "Part");
        FactoryObject = XSDS.$importEntity(schemaName, cdsName + "Factory");
        PlanObject = XSDS.$importEntity(schemaName, cdsName + "PlanOrder");
        CustomerObject = XSDS.$importEntity(schemaName, cdsName + "Customer");
        DeletedPlanObject = XSDS.$importEntity(schemaName, cdsName + "DeletedPlanOrders");
        if (oJSONEntityData.Cmd == 'Create') {
            var product = oJSONEntityData.Product.split("__");
            var sfgproduct = oJSONEntityData.Semifinished.split("__");
            var orderPlan = {};
            orderPlan.PlanOrderNumber = "PO" + getNextKey("PlanOrder");
            orderPlan.Product = PartObject.$get({
                PartName: product[0],
                PartRevision: parseInt(product[1])
            });
            orderPlan.SemiFinishedPart = PartObject.$get({
                PartName: sfgproduct[0],
                PartRevision: parseInt(sfgproduct[1])
            });
            orderPlan.Description = oJSONEntityData.Description;
            orderPlan.Quantity = oJSONEntityData.Quantity;
            orderPlan.ManufacturingDate = new Date(); //new Date(oJSONEntityData.ManufacturingDate);
            orderPlan.Shift = oJSONEntityData.Shift;
            orderPlan.FactoryKey = FactoryObject.$get({
                FactoryName: oJSONEntityData.Factory
            });
            orderPlan.CustomerKey = CustomerObject.$find({
                CustomerName: oJSONEntityData.Customer
            });
            orderPlan.Status = "Open";
            orderPlan.AvailableQuantity = oJSONEntityData.Quantity;
            var bmrEditorEntity = new PlanObject(orderPlan)
            bmrEditorEntity.$save();
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Order Plan Was Created Successfully: " + orderPlan.PlanOrderNumber));
        } else if (oJSONEntityData.Cmd == 'Modify') {
            var product = oJSONEntityData.Product.split("__");
            var sfgproduct = oJSONEntityData.Semifinished.split("__");
            var orderPlan = {};
            orderPlan.PlanOrderNumber = oJSONEntityData.PlanOrderNumber;
            orderPlan.Product = PartObject.$get({
                PartName: product[0],
                PartRevision: parseInt(product[1])
            });
            orderPlan.SemiFinishedPart = PartObject.$get({
                PartName: sfgproduct[0],
                PartRevision: parseInt(sfgproduct[1])
            });
            orderPlan.Description = oJSONEntityData.Description;
            orderPlan.Quantity = oJSONEntityData.Quantity;
            orderPlan.ManufacturingDate = new Date(); //new Date(oJSONEntityData.ManufacturingDate);
            orderPlan.Shift = oJSONEntityData.Shift;
            orderPlan.FactoryKey = FactoryObject.$get({
                FactoryName: oJSONEntityData.Factory
            });
            orderPlan.CustomerKey = CustomerObject.$find({
                CustomerName: oJSONEntityData.Customer
            });
            var oEntity = PlanObject.$get({
                PlanOrderNumber: oJSONEntityData.PlanOrderNumber
            });
            var oEntityCompare = oEntity;
            if (oEntity !== null) {
                var changes = compareJSONObjects(orderPlan, oEntityCompare);
                if (changes !== "") {
                    // orderPlan.Status = "Modified";
                	orderPlan.Status = "Open";
                    orderPlan.AvailableQuantity = oJSONEntityData.Quantity;
                    oEntity.$discard();
                    var newEntity = new PlanObject(orderPlan);
                    newEntity.$save();
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify("Order Plan Was Modified Successfully:"));
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("No Changes to Modifiy==> " + oJSONEntityData.PlanOrderNumber));
                }
            }
        } else if (oJSONEntityData.Cmd == 'Delete') {
            var orderPlan = {};
            var oEntity = PlanObject.$get({
                PlanOrderNumber: oJSONEntityData.PlanOrderNumber
            });
            var oEntityCompare = oEntity;
            if (oEntity !== null) {
                oEntity.$discard();
                var delObject = {};
                delObject.DeletedPlanOrdersID = getNextKey("DeletedPlanOrdersID");
                delObject.PlanOrderNumber = oJSONEntityData.PlanOrderNumber;
                delObject.Product = oJSONEntityData.Product;
                delObject.SemiFinishedPart = oJSONEntityData.Semifinished;
                delObject.Quantity = oJSONEntityData.Quantity;
                delObject.CreatedDate = oJSONEntityData.createdDate;
                delObject.DeletedDate = new Date();
                delObject.SessionUser = oJSONEntityData.sessionUserId;
                var newEntity = new DeletedPlanObject(delObject);
                newEntity.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("Order Plan Was Deleted Successfully:"));
            } else {
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Bad Request"));
            }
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

function compareJSONObjects(obj1, obj2) {
    var result = "";
    for (var key1 in obj1) {
        for (var key2 in obj2) {
            if (key1 == "ManufacturingDate" && key2 == "ManufacturingDate") {
                result = result;
            } else { //
                if (key1 === key2) {
                    // result = result+"["+key1+","+key2+"]";
                    if (obj2[key2].toString().trim().replace(/\s\s+/g, ' ') != obj1[key1].toString().trim().replace(/\s\s+/g, ' ')) result = " [" + result + key1 + ' modified from ' + obj2[key2] + ' to ' + obj1[key1] + ', ';
                }
            }
        }
    }
    if (result == "") {
        return result;
    } else {
        return result + " ] ";
    }
}

function getNextKey(sequenceName) {
    try {
        var conn = $.db.getConnection();
        conn.prepareStatement("SET SCHEMA \"" + schemaName + "\"").execute();
        var pstmt = null;
        pstmt = conn.prepareStatement('SELECT \"' + schemaName + '\".\"' + schemaName + '.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
        var keyValue = '';
        var rs = null;
        if (pstmt != null) {
            rs = pstmt.executeQuery();
            if (rs.next()) {
                keyValue = rs.getInteger(1);
            }
        } else {
            keyValue = 0;
        }
        rs.close();
        pstmt.close();
        return keyValue;
    } catch (exception) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Exception while getting sequence =" + sequenceName + "Exception is " + exception.message);
    }
}