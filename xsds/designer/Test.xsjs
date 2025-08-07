var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var ModelTransaction = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.ModelTransaction", {
    TransactionId: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::modelTransactionId\""
    }
});
var OrderObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Orders", {
    OrderKey: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::OrderKeyId\""
    }
});
var OrderItemObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.OrderItem", {
    OrderItemKey: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::OrderItemKeyId\""
    }
});
var RuntimeUnitObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.RuntimeUnitStatus", {
    UnitStatusKey: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::UnitStatusId\""
    }
});
var UnitHistoryObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.UnitHistory", {
    UnitHistoryKey: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::UnitHistoryId\""
    }
});
var ConsumptionPlanObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.ConsumptionPlan", {
    ConsumptionPlanName: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::ConsumptionPlanId\""
    }
});
var BomObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Bom");
var ContextObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Context");
var BomItemObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.BomItem");
var WorkflowObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Workflow");
var PartObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Part");
var TransObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Transaction", {
    TransactionId: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::TransactionId\""
    }
});
var UnitObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Unit", {
    UnitKey: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::UnitId\""
    }
});
var unitStatus = {
    unitCreated: 'UNIT_CREATED',
    unitStarted: 'UNIT_STARTED',
    unitCompleted: 'UNIT_COMPLETED',
    unitShipped: 'UNIT_SHIPPED',
    unitScrapped: 'UNIT_SCRAPPED',
    unitOnHold: 'UNIT_ON_HOLD',
    unitQuanrantined: 'UNIT_QUARANTINED',
    unitReleased: 'UNIT_RELEASED',
    unitQueued: 'UNIT_QUEUED',
    unitFinished: 'UNIT_FINISHED'
};

function getEntityKey(obj1) {
        var result = "";
        for (var key in obj1) {
            if (result === "") result = result + obj1[key];
            else result = result + "__" + obj1[key];
        }
        return result;
    }
function logTransaction(EntityName, EntityKey, TransactionName, contextvalue) {
    var oJSONTranData = {};
    oJSONTranData.FactoryName = contextvalue.FactoryName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.EmployeeId = "admin";
    oJSONTranData.ProductionLine = contextvalue.ProductionLineName;
    oJSONTranData.EquipmentName = contextvalue.EquipmentName;
    oJSONTranData.TransactionName = TransactionName;
    oJSONTranData.OperationName = "Receiving";
    oJSONTranData.ContextType = "Admin1";
    oJSONTranData.WorkFlowName = contextvalue.WorkFlowName;
    oJSONTranData.EntityName = EntityName;
    oJSONTranData.EntityKey = EntityKey;
    var transObject = new TransObject(oJSONTranData);
    transObject.$save();
    return transObject;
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

function createBomItem(bomItemName, part, sessionUser, bomName, contextvalue) {
    var entity2;
    try {
        if (BomItemObject !== undefined && BomItemObject !== null) {
            var createJSONData = {};
            createJSONData.KeyData = {
                BomItemName: bomItemName
            };
            var keyData = createJSONData.KeyData;
            var entityObject1 = {};
            entityObject1.BomItemName = bomItemName;
            entityObject1.PlannedQty = 100.0;
            entityObject1.Level = 1;
            entityObject1.Sequence = 1;
            var bomObject = BomObject.$get({
                BomName: bomName,
                BomRevision: 1
            });
            var partObject = PartObject.$get({
                PartName: part,
                PartRevision: 1
            });
            var workflowObject = WorkflowObject.$get({
                WorkflowName: contextvalue.WorkFlowName
            });
            entityObject1.BomKey = bomObject;
            entityObject1.PartKey = partObject;
            entityObject1.WorkflowKey = workflowObject;
            var oModelTran1 = logModelTransaction("CREATE", entityObject1, "", "BomItem", keyData, sessionUser);
            entityObject1.ModelTransactions = oModelTran1;
            entity2 = new BomItemObject(entityObject1);
            entity2.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("BomItem OK"));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return bomItemName;
}

function createParts(partName, sessionUser) {
    var entity1;
    try {
        if (PartObject !== undefined && PartObject !== null) {
            var entityObject1 = {};
            entityObject1.PartName = partName;
            entityObject1.PartRevision = 1;
            entityObject1.PartDescription = "Part_Test_Sample";
            entityObject1.ExpirationDate = new Date().toString();
            var createJSONData = {};
            createJSONData.KeyData = {
                PartName: partName,
                PartRevision: 1
            };
            var keyData = createJSONData.KeyData;
            var oModelTran1 = logModelTransaction("CREATE", entityObject1, "", "Part", keyData, sessionUser);
            entityObject1.ModelTransactions = oModelTran1;
            entity1 = new PartObject(entityObject1);
            entity1.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Part OK"));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return partName;
}

function createOrders(orderNumber) {
    var entity1 = null;
    var entityObject1 = {};
    try {
        if (OrderObject !== undefined && OrderObject !== null) {
            var today = new Date();
            entityObject1.OrderNumber = orderNumber;
            entityObject1.Quantity = 100;
            entityObject1.PlannedCompletionDate = new Date();
            entityObject1.DeliveryDate = new Date();
            entity1 = new OrderObject(entityObject1);
            entity1.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Order OK"));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return entity1.OrderKey;
}

function createOrderItems(bomName, part, orders, orderItem) {
    var entity3 = null;
    var entityObject1 = {};
    try {
        if (OrderItemObject !== undefined && OrderItemObject !== null) {
            var bomObject = BomObject.$get({
                BomName: bomName,
                BomRevision: 1
            });
            var partObject = PartObject.$get({
                PartName: part,
                PartRevision: 1
            });
            var orderObject = OrderObject.$get({
                OrderKey: orders
            });
            entityObject1.OrderItemNumber = orderItem;
            entityObject1.Description = "Test_OrderItem";
            entityObject1.PartKey = partObject;
            entityObject1.BomKey = bomObject;
            entityObject1.OrderKey = orderObject;
            entityObject1.FactoryName = "AtachiFactory";
            entityObject1.Quantity = 100;
            entity3 = new OrderItemObject(entityObject1);
            entity3.$save();
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return entity3.OrderItemKey;
}

function createUnit(part, orderItem, unit, firstOperationName, contextvalue) {
    var firstOperation = firstOperationName;
    var entity = null;
    var entity1 = null;
    var entity2 = null;
    var entityObject1 = {};
    var runtimeUnitStatus = {};
    var unitHistory = {};
    try {
        if (UnitObject !== undefined && UnitObject !== null) {
            var Trans = null;
            var partObject = PartObject.$get({
                PartName: part,
                PartRevision: 1
            });
            var orderItemObject = OrderItemObject.$get({
                OrderItemKey: parseInt(orderItem)
            });
            entityObject1.UnitNumber = unit;
            entityObject1.PartKey = partObject;
            entityObject1.OrderItemObj = orderItemObject;
            Trans = logTransaction("Unit", entityObject1.UnitKey, unitStatus.unitCreated, contextvalue);
            entityObject1.Transactions = Trans;
            entity = new UnitObject(entityObject1);
            entity.$save();
            if (RuntimeUnitObject !== undefined && RuntimeUnitObject !== null) {
                var unitObject = UnitObject.$get({
                    UnitKey: entity.UnitKey
                });
                runtimeUnitStatus.UnitKey = unitObject;
                runtimeUnitStatus.Status = unitStatus.unitCreated;
                runtimeUnitStatus.WorkFlowName = contextvalue.WorkFlowName;
                runtimeUnitStatus.QtyCreated = 5.0;
                runtimeUnitStatus.CreationTime = new Date();
                runtimeUnitStatus.LastModifiedTime = new Date();
                Trans = logTransaction("RuntimeUnitStatus", runtimeUnitStatus.UnitStatusKey, unitStatus.unitCreated, contextvalue);
                runtimeUnitStatus.Transactions = Trans;
                entity1 = new RuntimeUnitObject(runtimeUnitStatus);
                entity1.$save();
                if (UnitHistoryObject !== undefined && UnitHistoryObject !== null) {
                    unitHistory.UnitKey = unitObject;
                    unitHistory.Status = unitStatus.unitCreated;
                    unitHistory.WorkFlowName = contextvalue.WorkFlowName;
                    unitHistory.QtyCreated = 5;
                    unitHistory.CreationTime = new Date();
                    unitHistory.LastModifiedTime = new Date();
                    Trans = logTransaction("UnitHistory", unitHistory.UnitHistoryKey, unitStatus.unitCreated, contextvalue);
                    unitHistory.Transactions = Trans;
                    entity2 = new UnitHistoryObject(unitHistory);
                    entity2.$save();
                    var unitStatusInstance = RuntimeUnitObject.$get({
                        UnitStatusKey: entity1.UnitStatusKey
                    });
                    unitStatusInstance.Status = unitStatus.unitQueued;
                    unitStatusInstance.CurrentOperationName = firstOperation;
                    unitStatusInstance.WorkFlowName = contextvalue.WorkFlowName;
                    unitStatusInstance.LastModifiedTime = new Date();
                    Trans = logTransaction("RuntimeUnitStatus", entity1.UnitStatusKey.toString(), unitStatus.unitQueued, contextvalue);
                    unitStatusInstance.Transactions = Trans;
                    unitStatusInstance.$save();
                    var unitHistoryJSON = {};
                    unitHistoryJSON.Status = unitStatus.unitQueued;
                    unitHistoryJSON.CurrentOperationName = firstOperation;
                    unitHistoryJSON.WorkFlowName = contextvalue.WorkFlowName;
                    unitHistoryJSON.CreationTime = new Date();
                    unitHistoryJSON.LastModifiedTime = new Date();
                    unitHistoryJSON.UnitKey = unitObject;
                    Trans = logTransaction("UnitHistory", unitHistoryJSON.UnitHistoryKey, unitStatus.unitCreated, contextvalue);
                    unitHistoryJSON.Transactions = Trans;
                    var entity3 = new UnitHistoryObject(unitHistoryJSON);
                    entity3.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Ok" + firstOperation + "," + entity1.UnitStatusKey));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject1);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return entity.UnitKey;
}

function addDays(d, days) {
    d.setTime(d.getTime() + days * 1000 * 60 * 60 * 24);
    return d;
}

function createConsumptionPlan(unit, orderItem, bomItem, part) {
    var entity3 = null;
    var entityObject1 = {};
    try {
        if (ConsumptionPlanObject !== undefined && ConsumptionPlanObject !== null) {
            var unitObject = UnitObject.$get({
                UnitKey: unit
            });
            var bomItemObject = BomItemObject.$get({
                BomItemName: bomItem
            });
            var partObject = PartObject.$get({
                PartName: part,
                PartRevision: 1
            });
            var orderItemObject = OrderItemObject.$get({
                OrderItemKey: orderItem
            });
            entityObject1.UnitKey = unitObject;
            entityObject1.OrderItemKey = orderItemObject;
            entityObject1.PartKey = partObject;
            entityObject1.BomItemKey = bomItemObject;
            entityObject1.PlannedQty = 100;
            entityObject1.PlanCreationTime = new Date();
            entity3 = new ConsumptionPlanObject(entityObject1);
            entity3.$save();
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return entity3.ConsumptionPlanName;
}

function createBom(date, sequence, sessionUser, firstOperationName, ContextId) {
    var bomName = "BOM" + date + "_" + sequence;
    var revision = 1;
    var partNameA = "CONPA" + date + "_" + sequence;
    var partNameB = "CONPB" + date + "_" + sequence;
    var bomItemNameA = "BOMITEM1" + date + "_" + sequence;
    var bomItemNameB = "BOMITEM2" + date + "_" + sequence;
    var order = "WO" + date + "_" + sequence;
    var orderItemA = "WOI1" + date + "_" + sequence;
    var orderItemB = "WOI2" + date + "_" + sequence;
    var unitA = "UNITA" + date + "_" + sequence;
    var unitB = "UNITB" + date + "_" + sequence;
    var contextvalue = ContextObject.$get({
        ContextId: parseInt(ContextId)
    });
    try {
        if (BomObject !== undefined && BomObject !== null) {
            var entityObject = {};
            entityObject.BomName = bomName;
            entityObject.BomRevision = revision;
            entityObject.Source = "Test_Bom";
            var createJSONData = {};
            createJSONData.KeyData = {
                BomName: bomName,
                BomRevision: parseInt(revision)
            };
            var keyData = createJSONData.KeyData;
            var oModelTran = logModelTransaction("CREATE", entityObject, "", "Bom", keyData, sessionUser);
            entityObject.ModelTransactions = oModelTran;
            var entity = new BomObject(entityObject);
            entity.$save();
            var orders = createOrders(order);
            var part1 = createParts(partNameA, sessionUser);
            var bomItem1 = createBomItem(bomItemNameA, part1, sessionUser, bomName, contextvalue);
            var orderItem1 = createOrderItems(bomName, part1, orders, orderItemA);
            var unit1 = createUnit(part1, orderItem1, unitA, firstOperationName, contextvalue);
            var consumptionPlan1 = createConsumptionPlan(unit1, orderItem1, bomItem1, part1);
            var part2 = createParts(partNameB, sessionUser);
            var bomItem2 = createBomItem(bomItemNameB, part2, sessionUser, bomName, contextvalue);
            var orderItem3 = createOrderItems(bomName, part2, orders, orderItemB);
            var unit3 = createUnit(part2, orderItem3, unitB, firstOperationName, contextvalue);
            var consumptionPlan3 = createConsumptionPlan(unit3, orderItem3, bomItem2, part2);
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("OK" + orders + "," + bomItem2 + "," + bomItem1 + "," + part2 + "," + part1 + "," + bomName + "," + orderItem1 + "," + orderItem3 + "," + unit1 + "," + unit3 + "," + consumptionPlan1 + "," + consumptionPlan3));
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("OK" + bomName));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(JSON.stringify("Invalid Entity Name=" + EntityObject));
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
        var oJSONEntityData = viewData.JSONEntityData;
        var enter = oJSONEntityData.enteredText;
        var EntityObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.TestBom", {
            TestId: {
                $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::TestBomId\""
            }
        });
        for (var j = 0; j < parseInt(enter); j++) {
            if (EntityObject !== undefined && EntityObject !== null) {
                var entityObject = new EntityObject();
                entityObject.$save();
                createBom(oJSONEntityData.StartDate, entityObject.TestId, oJSONEntityData.sessionUser, oJSONEntityData.firstOperationName, oJSONEntityData.ContextId);
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(JSON.stringify("Invalid Entity Name=" + EntityObject));
            }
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
