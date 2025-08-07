$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function TimeStampselectQuery(tablename, schemaName, cdsName) {
    try {
        var ConfigurationEntityObject = XSDS.$importEntity(schemaName, "" + cdsName + "Configuration", {}, {
            $schemaName: schemaName
        });
        var EntityQueryresult = ConfigurationEntityObject.$query().$where(ConfigurationEntityObject.ConfigurationStatus.$eq('TRUE')).$execute();
        var TimeZone = EntityQueryresult[0].TimeZone;
        var conn = $.db.getConnection();
        var pstmt = null;
        pstmt = conn.prepareStatement("SELECT COLUMN_NAME,DATA_TYPE_NAME FROM TABLE_COLUMNS where TABLE_NAME = '" + tablename + "' and SCHEMA_NAME = '" + schemaName + "' ")
        var query = "SELECT ";
        var rs = null;
        if (pstmt != null) {
            rs = pstmt.executeQuery();
            while (rs.next()) {
                var ColumnName = rs.getString(1);
                var DataType = rs.getString(2);
                var colName = "\"" + ColumnName + "\"";
                if (DataType == "TIMESTAMP") {
                    query = query + " SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (" + colName + ", \'" + TimeZone + "\')),\'.\') " + colName + ",";
                } else {
                    //query = query+' "'+columnsMetadata[i].name+'"';
                    query = query + colName + "" + ",";
                }
            }
        }
        rs.close();
        pstmt.close();
        query = query.substring(0, query.length - 1)
        return query;
    } catch (exception) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Exception " + exception.message);
    }
}