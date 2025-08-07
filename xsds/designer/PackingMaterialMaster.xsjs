var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var PackingMaterialName = oJSONEntityData.PackingMaterialNumber;
        var PSerialNmbr = oJSONEntityData.PSerialNumber;
        var BatchNmbr = oJSONEntityData.BatchNumber;
        var ReceivingDfcts = oJSONEntityData.ReceivingDefects;
        var UM = oJSONEntityData.UOM;
        var LossQty = oJSONEntityData.LossQuantity;
        var LossRsn = oJSONEntityData.LossReason;
        var Cmt = oJSONEntityData.Comment;
        var receivingQuantity = oJSONEntityData.ReceivedQuantity;
        
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        
        var PartMasterObject = XSDS.$importEntity(schemaName,cdsName+"PackingMaster", {
            PackingMasterKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::PackingMaster\""
            }
        });
        
        
        
        
        oJSONEntityData.QCStatus = 'Received';
        var oEntity = PartMasterObject.$find({
            PackingMaterialNumber: PackingMaterialName,
            PSerialNumber: PSerialNmbr,
            BatchNumber: BatchNmbr
        });
        if (oEntity != null && oEntity != undefined) {
            if (LossQty != null && LossQty != undefined && LossQty != '' && parseFloat(LossQty) > 0) {
                oEntity.ReceivedQuantity = (parseFloat(receivingQuantity)) + parseFloat(oEntity.ReceivedQuantity);;
                oEntity.RemainingQuantity = (parseFloat(receivingQuantity) - parseFloat(LossQty)) + parseFloat(oEntity.RemainingQuantity);
                oEntity.LossQuantity = parseFloat(oEntity.LossQuantity) + parseFloat(LossQty);
            } else {
                oEntity.ReceivedQuantity = parseFloat(oEntity.ReceivedQuantity) + parseFloat(receivingQuantity);
                oEntity.RemainingQuantity = parseFloat(oEntity.RemainingQuantity) + parseFloat(receivingQuantity);
                oEntity.LossQuantity = LossQty;
            }
            oEntity.PSerialNumber = PSerialNmbr;
            oEntity.ReceivingDefects = ReceivingDfcts;
            oEntity.UOM = UM;
            oEntity.LossReason = LossRsn;
            oEntity.Comment = Cmt;
            oEntity.BatchNumber = BatchNmbr;
            oEntity.$save();
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Material Receiving Updated Successfully"));
        } else {
            oJSONEntityData.RemainingQuantity = (parseFloat(receivingQuantity) - parseFloat(LossQty))
            var entityObj = new PartMasterObject(oJSONEntityData);
            entityObj.$save();
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Material Receiving Created Successfully"));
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