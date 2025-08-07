var responseBody = "";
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
    var now = new Date()
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    var currentDate = now.getDate() + "-" + months[now.getMonth()] + "-" + now.getFullYear();
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var action = viewData.Action;
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + "YCRBMR", {}, {
            $schemaName: schemaName
        });
        var UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {}, {
            $schemaName: schemaName
        });
        var MappingObject = XSDS.$importEntity(schemaName, cdsName + "YCRMapping", {
            MapId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::YCRDataMapId\""
            }
        });
        var oEntity = EntityObject.$get(viewData.KeyData);
        if (oEntity !== null) {
            if (action === "Start") {
                oEntity.BatchNumber = UnitObject.$find({
                    UnitNumber: oJSONEntityData.BatchNumber
                });
                oEntity.StartTimeStamp = new Date();
                oEntity.CreatedBy = oJSONEntityData.CreatedBy;
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("YCR Start Time Updated Successfully for " + oEntity.BatchNumber.UnitNumber));
            } else if (action === "CheckedBy") {
                oEntity.CheckedBy = oJSONEntityData.CheckedBy;
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("YCR CheckedBy Value Updated Successfully for " + oEntity.BatchNumber.UnitNumber));
            } else if (action === "CreatedBy") {
                oEntity.CreatedBy = oJSONEntityData.CreatedBy;
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("YCR CreatedBy Value Updated Successfully for " + oEntity.BatchNumber.UnitNumber));
            } else {
                oEntity.CreatedTimeStamp = new Date();
                oEntity.CreatedBy = oJSONEntityData.CreatedBy;
                oEntity.FinishTimeStamp = new Date();
                oEntity.$save();
                if (viewData.PDSdata !== undefined && oEntity !== null) {
                    var oPDSKey = getNextKey("YCRObjectMapId");
                    for (var i = 0; i < viewData.PDSdata.length; i++) {
                        var oMapping = new MappingObject(viewData.PDSdata[i]);
                        oMapping.PDSObjectID = oPDSKey; //oEntity.PDSObjectID;
                        //oMapping.YcrName     = oJSONEntityData.YcrName;
                        oMapping.$save();
                    }
                    oEntity.ObsoleteData = oEntity.PDSObjectID;
                    oEntity.ObsoletedTimeStamp = new Date();
                    //oEntity.PDSObjectID =
                    oEntity.PDSObjectID = oPDSKey;
                    oEntity.$save();
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("YCR Object Modified Successfully  " + oEntity.BatchNumber.UnitNumber));
            }
        } else {
            oJSONEntityData.StartTimeStamp = new Date();
            oJSONEntityData.CreatedTimeStamp = new Date();
            oJSONEntityData.UnitNumber = oJSONEntityData.BatchNumber;
           
            oJSONEntityData.BatchNumber = UnitObject.$find({
                UnitNumber: oJSONEntityData.BatchNumber
            });
            var oEntity = new EntityObject(oJSONEntityData);
            oEntity.$save();
            if (viewData.PDSdata !== undefined && viewData.PDSdata.length > 0 && oEntity !== null) {
                var oPDSKey = getNextKey("YCRObjectMapId");
                for (var i = 0; i < viewData.PDSdata.length; i++) {
                    var oMapping = new MappingObject(viewData.PDSdata[i]);
                    oMapping.PDSObjectID = oPDSKey;
                    oMapping.$save();
                }
                oEntity.PDSObjectID = oPDSKey;
                oEntity.$save();
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("YCR Object Created Successfully " + oEntity.BatchNumber.UnitNumber));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Name is null or empty");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}