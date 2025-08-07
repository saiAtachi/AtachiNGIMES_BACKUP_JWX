var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;



function getEntityKey(obj1) {
    var result = "";
    for (var key in obj1) {
        if (result === "") result = result + obj1[key];
        else result = result + "__" + obj1[key];
    }
    return result;
}

function logModelTransaction(actionName, oJSONEntityData, changeDesc, entityName, entityKey, sessionUser) {
    var oJSONTranData = {};
    oJSONTranData.MethodName = actionName;
    oJSONTranData.TransactionName = actionName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.InputParameters = JSON.stringify(oJSONEntityData);
    oJSONTranData.ChangedBy = sessionUser;
    oJSONTranData.ChangeDescription = changeDesc;
    oJSONTranData.EntityName = entityName;
    oJSONTranData.EntityKey = getEntityKey(entityKey);
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}

function createOrders(viewData, sessionUser) {
    var orderValue = viewData.JSONEntityData;
    var componentValue = viewData.JSONEntityData1;
    var operationValue = viewData.JSONEntityData2;
    try {
        for (var i = 0; i < orderValue.length; i++) {
            if (OrderObject !== null && OrderObject !== undefined) {
                var entity1 = null;
                var entityObject1 = {};
                entityObject1.OrderNumber = orderValue[i].OrderNumber;
                entityObject1.ERPOrderNumber = orderValue[i].SalesOrder;
                entityObject1.Quantity = parseInt(orderValue[i].Quantity);
                entityObject1.PlannedCompletionDate = new Date(parseInt(orderValue[i].PlannedCompletionDate.substr(6)));
                entityObject1.DeliveryDate = new Date(parseInt(orderValue[i].DeliveryDate.substr(6)));
                entity1 = new OrderObject(entityObject1);
                entity1.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Orders Are Created Successfully"));
            } else {
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Order Item Already Exist"));
            }
            var entity3 = BomObject.$get({
                BomName: orderValue[i].Material,
                BomRevision: 10
            });
            if (entity3 == null) {
                var entityObject3 = {};
                entityObject3.BomName = orderValue[i].Material;
                entityObject3.BomRevision = 10;
                entityObject3.Source = "";
                var createJSONData = {};
                createJSONData.KeyData = {
                    BomName: orderValue[i].Material,
                    BomRevision: 10
                };
                var keyData = createJSONData.KeyData;
                var oModelTran = logModelTransaction("CREATE", entityObject3, "", "Bom", keyData, sessionUser);
                entityObject3.ModelTransactions = oModelTran;
                entity3 = new BomObject(entityObject3);
                entity3.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Bom Are Created Successfully"));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(JSON.stringify("Bom Already Exist"));
            }
            var entity4 = PartObject.$get({
                PartName: orderValue[i].Material,
                PartRevision: 1
            });
            if (entity4 === null) {
                var entityObject4 = {};
                entityObject4.PartName = orderValue[i].Material;
                entityObject4.PartRevision = 1;
                entityObject4.PartDescription = orderValue[i].MaterialDescription;
                entityObject4.ExpirationDate = new Date().toString();
                var createJSONData1 = {};
                createJSONData1.KeyData = {
                    PartName: orderValue[i].Material,
                    PartRevision: 1
                };
                var keyData1 = createJSONData1.KeyData;
                var oModelTran2 = logModelTransaction("CREATE", entityObject4, "", "Part", keyData1, sessionUser);
                entityObject4.ModelTransactions = oModelTran2;
                entity4 = new PartObject(entityObject4);
                entity4.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Part OK"));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(JSON.stringify("Bom Already Exist"));
            }
            if (OrderItemObject !== null && OrderItemObject !== undefined) {
                var entity2 = null;
                var entityObject2 = {};
                entityObject2.OrderItemNumber = orderValue[i].OrderItem;
                entityObject2.PartKey = entity4;
                entityObject2.BomKey = entity3;
                entityObject2.FactoryName = orderValue[i].Plant;
                entityObject2.Quantity = parseInt(orderValue[i].Quantity);
                entityObject2.OrderKey = entity1;
                entity2 = new OrderItemObject(entityObject2);
                entity2.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("OrderItem Are Created Successfully"));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(JSON.stringify("Bom Already Exist"));
            }
            for (var j = 0; j < componentValue.length; j++) {
                var compfieldValue = componentValue[j];
                for (var k = 0; k < compfieldValue.length; k++) {
                    if (compfieldValue[k].OrderNumber == orderValue[i].OrderNumber) {
                        var entity5 = BomItemObject.$get({
                            BomItemName: compfieldValue[k].Item
                        });
                        if (entity5 === null) {
                            var createJSONData = {};
                            createJSONData.KeyData = {
                                BomItemName: compfieldValue[k].Item
                            };
                            var keyData = createJSONData.KeyData;
                            var entityObject5 = {};
                            entityObject5.BomItemName = compfieldValue[k].Item;
                            entityObject5.PlannedQty = compfieldValue[k].ReqmtQty;
                            entityObject5.Level = 1;
                            entityObject5.Sequence = 1;
                            entityObject5.PartKey = entity4;
                            entityObject5.BomKey = entity3;
                            var oModelTran1 = logModelTransaction("CREATE", entityObject5, "", "BomItem", keyData, sessionUser);
                            entityObject5.ModelTransactions = oModelTran1;
                            entity5 = new BomItemObject(entityObject5);
                            entity5.$save();
                            $.response.status = $.net.http.CREATED;
                            $.response.setBody(JSON.stringify("BomItem OK"));
                        } else {
                            $.response.status = $.net.http.BAD_REQUEST;
                            $.response.setBody("Already BomItem Exist");
                        }
                    }
                }
            }
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
}
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var OrderObject = XSDS.$importEntity(schemaName, cdsName + "Orders", {
            OrderKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::OrderKeyId\""
            }
        });
        var OrderItemObject = XSDS.$importEntity(schemaName, cdsName + "OrderItem", {
            OrderItemKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::OrderItemKeyId\""
            }
        });
        var BomObject = XSDS.$importEntity(schemaName, cdsName + "Bom");
        var PartObject = XSDS.$importEntity(schemaName, cdsName + "Part");
        var BomItemObject = XSDS.$importEntity(schemaName, cdsName + "BomItem");
        var ModelTransaction = XSDS.$importEntity(schemaName, cdsName + "ModelTransaction", {
            TransactionId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::modelTransactionId\""
            }
        });
        var oJSONEntityData = viewData.JSONEntityData;
        if (oJSONEntityData !== undefined && oJSONEntityData !== null) {
            createOrders(viewData, "Admin");
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(JSON.stringify("Invalid Entity Name="));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}