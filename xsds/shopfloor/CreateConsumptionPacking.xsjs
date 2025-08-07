var responseBody = null;
var schemaName = "";
var cdsName = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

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
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var oJSONEntityData = viewData.JSONEntityData;
    var Con = oJSONEntityData.Con;
    schemaName = viewData.schemaName;
    cdsName = viewData.cdsName;
    var EntityObject = XSDS.$importEntity(schemaName, cdsName + "ConsumptionPackingRecord", {
        ConsumptionPackingId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ConsumptionPackingId\""
        }
    });
    var PackWeighingObject = XSDS.$importEntity(schemaName, cdsName + "PackWeighing");
    var SecPackWeighingObject = XSDS.$importEntity(schemaName, cdsName + "PackingMaster");
    var FinishedGoodStoreObject = XSDS.$importEntity(schemaName, cdsName + "FinishedGoodStore");
    if (Con == "PACKING") {
        var entityObject = {};
        if (EntityObject !== null && EntityObject !== undefined) {
            entityObject.ConsumptionPackingId = getNextKey("ConsumptionPackingId");
            entityObject.UnitKey = oJSONEntityData.UnitKey;
            entityObject.PbomName = oJSONEntityData.PbomName;
            entityObject.PMaterialName = oJSONEntityData.PMaterialName;
            entityObject.secPackingMaterial = oJSONEntityData.secPackingMaterialName;
            entityObject.ConsumeSecondaryPacking = oJSONEntityData.ConsumeSecondaryPackingQTY;
            entityObject.PlanBatchNumber = oJSONEntityData.PlanBatchNumber;
            entityObject.ConsumedQty = oJSONEntityData.ConsumedQty;
            entityObject.ConsumedPackMtlQty = oJSONEntityData.ConsumedPackMtlQty;
            entityObject.PlannedQty = oJSONEntityData.PlannedQty;
            entityObject.ConsumptionTime = new Date();
            entityObject.ConsumedBy = "PACKING"
            entityObject.UserName = oJSONEntityData.UserName;
            entityObject.ContextId = oJSONEntityData.ContextId;
            var oEntity = new EntityObject(entityObject);
            oEntity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Packing Material Consumed."));
            if (FinishedGoodStoreObject !== null && FinishedGoodStoreObject !== undefined) {
                var Entity = FinishedGoodStoreObject.$find({
                    BatchNumber: oJSONEntityData.UnitKey
                });
                var totalQty = Entity.TotalQuantity;
                if (totalQty !== null && totalQty !== undefined) {
                    var QTY = parseFloat(Entity.TotalQuantity) - parseFloat(oJSONEntityData.ConsumedQty);
                    var consumeQTY = parseFloat(Entity.ConsumedQuantity) + parseFloat(oJSONEntityData.ConsumedQty);
                    Entity.ConsumedQuantity = parseFloat(consumeQTY);
                    Entity.TotalQuantity = parseFloat(QTY) /*.toString()*/ ;
                    Entity.$save();
                } else {
                    var QTY = parseFloat(Entity.ApprovedQuantity) - parseFloat(oJSONEntityData.ConsumedQty);
                    Entity.ConsumedQuantity = parseFloat(oJSONEntityData.ConsumedQty);
                    Entity.TotalQuantity = parseFloat(QTY);
                    Entity.$save();
                }
            }
            if (PackWeighingObject !== null && PackWeighingObject !== undefined) {
                var Entity = PackWeighingObject.$find({
                    PlanOrder: oJSONEntityData.fgPlnOrdr
                });
                var totalQty = Entity.ActualWeight;
                if (totalQty !== null && totalQty !== undefined) {
                    var QTY = parseFloat(Entity.ActualWeight) - parseFloat(oJSONEntityData.ConsumedPackMtlQty);
                    Entity.ActualWeight = parseFloat(QTY);
                    Entity.$save();
                }
            }
            if (SecPackWeighingObject !== null && SecPackWeighingObject !== undefined) {
                var SecPackEntity = SecPackWeighingObject.$find({
                    PackingMaterialNumber: entityObject.secPackingMaterial
                });
                responseBody = responseBody + 'Testing: ' + SecPackEntity;
                responseBody = responseBody + ' totalQty 12: ' + SecPackEntity.RemainingQuantity;
                var totalQty = SecPackEntity.RemainingQuantity;
                responseBody = responseBody + ' totalQty Testing: ' + totalQty;
                if (totalQty !== null && totalQty !== undefined) {
                    responseBody = responseBody + ' Husna SecPackEntity RemainingQuantity: ' + SecPackEntity.RemainingQuantity;
                    responseBody = responseBody + ' Husna2 oJSONEntityData ConsumeSecondaryPacking 2: ' + entityObject.ConsumeSecondaryPacking;
                    var QTY = parseFloat(SecPackEntity.RemainingQuantity) - parseFloat(entityObject.ConsumeSecondaryPacking);
                    SecPackEntity.RemainingQuantity = parseFloat(QTY);
                    SecPackEntity.$save();
                }
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    } else {
        var entityObject = {};
        if (EntityObject !== null && EntityObject !== undefined) {
            entityObject.ConsumptionPackingId = getNextKey("ConsumptionPackingId");
            entityObject.UnitKey = oJSONEntityData.UnitKey;
            entityObject.PbomName = oJSONEntityData.PbomName;
            entityObject.PMaterialName = oJSONEntityData.PMaterialName;
            entityObject.secPackingMaterial = oJSONEntityData.secPackingMaterialName;
            entityObject.ConsumeSecondaryPacking = oJSONEntityData.ConsumeSecondaryPackingQTY;
            entityObject.PlanBatchNumber = oJSONEntityData.PlanBatchNumber;
            entityObject.ConsumedQty = oJSONEntityData.ConsumedQty;
            entityObject.ConsumedPackMtlQty = oJSONEntityData.ConsumedPackMtlQty;
            entityObject.PlannedQty = oJSONEntityData.PlannedQty;
            entityObject.ConsumptionTime = new Date();
            entityObject.ConsumedBy = "BATCH"
            entityObject.UserName = oJSONEntityData.UserName;
            entityObject.ContextId = oJSONEntityData.ContextId;
            var oEntity = new EntityObject(entityObject);
            oEntity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Batch Material Consumed."));
            if (FinishedGoodStoreObject !== null && FinishedGoodStoreObject !== undefined) {
                var Entity = FinishedGoodStoreObject.$find({
                    ProductName: oJSONEntityData.PbomName
                });
                var totalQty = Entity.TotalQuantity;
                if (EntityObject !== null && EntityObject !== undefined) {
                    var QTY = parseFloat(Entity.TotalQuantity) - parseFloat(oJSONEntityData.ConsumedQty);
                    var ConsumeQTY = parseFloat(Entity.ConsumedQuantity) + parseFloat(oJSONEntityData.ConsumedQty);
                    Entity.ConsumedQuantity = oJSONEntityData.ConsumeQTY;
                    Entity.TotalQuantity = QTY /*.toString()*/ ;
                    Entity.$save();
                } else {
                    var QTY = parseFloat(Entity.ApprovedQuantity) - parseFloat(oJSONEntityData.ConsumedQty);
                    Entity.ConsumedQuantity = oJSONEntityData.ConsumedQty;
                    Entity.TotalQuantity = QTY /*.toString()*/ ;
                    Entity.$save();
                }
            }
            if (PackWeighingObject !== null && PackWeighingObject !== undefined) {
                var Entity = PackWeighingObject.$find({
                    PlanOrder: oJSONEntityData.fgPlnOrdr
                });
                var totalQty = Entity.ActualWeight;
                if (totalQty !== null && totalQty !== undefined) {
                    var QTY = parseFloat(Entity.ActualWeight) - parseFloat(oJSONEntityData.ConsumedPackMtlQty);
                    Entity.ActualWeight = parseFloat(QTY);
                    Entity.$save();
                }
            }
            if (SecPackWeighingObject !== null && SecPackWeighingObject !== undefined) {
                var SecPackEntity = SecPackWeighingObject.$find({
                    PackingMaterialNumber: entityObject.secPackingMaterial
                });
                responseBody = responseBody + 'Testing: ' + SecPackEntity;
                responseBody = responseBody + ' totalQty 12: ' + SecPackEntity.RemainingQuantity;
                var totalQty = SecPackEntity.RemainingQuantity;
                responseBody = responseBody + ' totalQty Testing: ' + totalQty;
                if (totalQty !== null && totalQty !== undefined) {
                    responseBody = responseBody + ' Husna SecPackEntity RemainingQuantity: ' + SecPackEntity.RemainingQuantity;
                    responseBody = responseBody + ' Husna2 oJSONEntityData ConsumeSecondaryPacking 2: ' + entityObject.ConsumeSecondaryPacking;
                    var QTY = parseFloat(SecPackEntity.RemainingQuantity) - parseFloat(entityObject.ConsumeSecondaryPacking);
                    SecPackEntity.RemainingQuantity = parseFloat(QTY);
                    SecPackEntity.$save();
                }
            }
        }
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}