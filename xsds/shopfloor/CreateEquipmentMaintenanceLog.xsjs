var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName = "";
var cdsName = "";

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
    var keyData = viewData.KeyData;
    schemaName = viewData.schemaName;
    cdsName = viewData.cdsName;
    var EquipmentHistoryObj = XSDS.$importEntity(schemaName, cdsName + "EquipmentMaintenanceLogHistory", {
        EquipmentHistoryId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::EquipmentHistoryId\""
        }
    });
    var equipmentMaintenanceLogObject = XSDS.$importEntity(schemaName, cdsName + "EquipmentMaintenanceLog");
    var entityObject = {};
    if (equipmentMaintenanceLogObject !== null && equipmentMaintenanceLogObject !== undefined) {
        var oEntity = equipmentMaintenanceLogObject.$get(keyData);
        oEntity.EquipmentObj = oJSONEntityData.EquipmentObj;
        oEntity.EquipmentId = oJSONEntityData.EquipmentId;
        oEntity.EquipmentActivity = oJSONEntityData.EquipmentActivity;
        oEntity.BomName = oJSONEntityData.BomName;
        oEntity.ReasonCodeObj = oJSONEntityData.ReasonCodeObj;
        oEntity.Status = oJSONEntityData.Status;
        oEntity.Calibrated = oJSONEntityData.Calibrated;
        oEntity.Comments = oJSONEntityData.Comments;
        oEntity.EquipmentCheckedBy = oJSONEntityData.EquipmentCheckedBy;
        oEntity.MaintenanceStartTime = oJSONEntityData.MaintenanceStartTime;
        oEntity.MaintenanceEndTime = oJSONEntityData.MaintenanceEndTime;
        oEntity.MaintenanceStartTimeUTC = oJSONEntityData.MaintenanceStartTimeUTC;
        oEntity.MaintenanceEndTimeUTC = oJSONEntityData.MaintenanceEndTimeUTC;
        oEntity.Duration = oJSONEntityData.Duration;
        oEntity.Shift = oJSONEntityData.Shift;
        oEntity.ApplicationUserObj = oJSONEntityData.ApplicationUserObj;
        //	oEntity = new equipmentMaintenanceLogObject(oEntity);
        oEntity.$save();
        var historyObj = {};
        historyObj.EquipmentLogId = oEntity.EquipmentLogId;
        historyObj.EquipmentObj = oJSONEntityData.EquipmentObj;
        historyObj.EquipmentId = oJSONEntityData.EquipmentId;
        historyObj.EquipmentActivity = oJSONEntityData.EquipmentActivity;
        historyObj.BomName = oJSONEntityData.BomName;
        historyObj.ReasonCodeObj = oJSONEntityData.ReasonCodeObj;
        historyObj.Status = oJSONEntityData.Status;
        historyObj.Calibrated = oJSONEntityData.Calibrated;
        historyObj.Comments = oJSONEntityData.Comments;
        historyObj.EquipmentCheckedBy = oJSONEntityData.EquipmentCheckedBy;
        historyObj.MaintenanceStartTime = oJSONEntityData.MaintenanceStartTime;
        historyObj.MaintenanceEndTime = oJSONEntityData.MaintenanceEndTime;
        historyObj.MaintenanceStartTimeUTC = oJSONEntityData.MaintenanceStartTimeUTC;
        historyObj.MaintenanceEndTimeUTC = oJSONEntityData.MaintenanceEndTimeUTC;
        historyObj.Duration = oJSONEntityData.Duration;
        historyObj.Shift = oJSONEntityData.Shift;
        historyObj.ApplicationUserObj = oJSONEntityData.ApplicationUserObj;
        // History insert end
        //oJSONEntityData.EquipmentHistoryId = getNextKey("EquipmentHistoryId");
        var newEntity = new EquipmentHistoryObj(historyObj);
        newEntity.$save();
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("EquipmentMaintenanceLog created Successfully"));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name=" + equipmentMaintenanceLogObject);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}