// this function is use to delete existing table.
function deleteTableIfExist() {
    try {
        var conn1 = $.db.getConnection();
        var query1 = 'drop table "'+schemaName+'"."UDA.' + dcsName + '"';
        var pstmt1 = conn1.prepareStatement(query1);
        responseBody = " Deleted and";
        return pstmt1.execute();
    } catch (exception) {
        responseBody = exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
        responseBody = " Newly ";
    } finally {
       
    }
}
// this function is use to delete table.
function deleteTable() {
    try {
        var conn1 = $.db.getConnection();
        var query1 = 'drop table "'+schemaName+'"."UDA.' + dcsName + '"';
        var pstmt1 = conn1.prepareStatement(query1);
        pstmt1.execute();
        $.response.status = $.net.http.CREATED;
        $.response.setBody("Object Deleted Successfully");
    } catch (exception) {
        responseBody = exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    } finally {
        
    }
}
// this function is use to create DCS Table.
var responseBody = "";
var schemaName = "";
var cdsName    = ""; 
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var dcsName = viewData.DcsName;
        var dcsType = viewData.DcsType;
        
        schemaName = viewData.schemaName;
        cdsName    = viewData.cdsName;
        
        if (viewData.Cmd !== undefined && viewData.Cmd === "Delete") {
            deleteTable();
        } else {
            deleteTableIfExist();
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"DataCollectionSetAttribute", {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntityQuery = EntityObject.$query();
                var results = oEntityQuery.$where(EntityObject.DcsName.$eq(dcsName)).$execute();
                var conn = $.db.getConnection();
              
                var query = 'create column table "'+schemaName+'"."' + "UDA." + dcsName + '"("SerialNumber" INTEGER not null,primary key ("SerialNumber"),';
               
                for (var index = 0; index < results.length; index++) {
                    var currentObj = results[index];
                    var attributeType = currentObj.AttributeType;
                    if (currentObj.AttributeName != "SerialNumber") {
                        switch (attributeType) {
                            case "Integer":
                                query = query + '"' + currentObj.AttributeName + '" INTEGER';
                                break;
                            case "String":
                                query = query + '"' + currentObj.AttributeName + '" VARCHAR(' + currentObj.Length + ') null';
                                break;
                            case "DecimalFloat":
                                query = query + '"' + currentObj.AttributeName
                                    //	+ '" DECIMAL';
                                    + '" DECIMAL(' + (currentObj.Precision + 10) + ',' + currentObj.Precision + ')';
                                break;
                            case "Boolean":
                                query = query + '"' + currentObj.AttributeName + '" VARCHAR(5) null';
                                break;
                            case "LocalDate":
                                query = query + '"' + currentObj.AttributeName + '" TIMESTAMP null';
                                break;
                        }
                        query = query + ', ';
                    }
                }
                query = query + '"OperationName" VARCHAR(32) null';
                query = query + ', ';
                query = query + '"DataCollectedTime" TIMESTAMP null';
                query = query + ', ';
                query = query + '"Axis" VARCHAR(32) null';
                query = query + ', ';
                if (dcsType == "Unit") {
                    query = query + '"EquipmentName" VARCHAR(32) null';
                    query = query + ', ';
                    query = query + '"UnitKey" INTEGER null';
                    query = query + ')';
                } else {
                    query = query + '"EquipmentName" VARCHAR(32) null';
                    query = query + ',';
                    query = query + '"EquipmentLogId" VARCHAR(32) null';
                    query = query + ')';
                }
              
                var pstmt = conn.prepareStatement(query);
                pstmt.execute();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(dcsName + responseBody + " Created Sucessfully.");
            }
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + JSON.stringify(body));
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {
    
}