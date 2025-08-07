function iterateArray(conObj, inputObj) {
        for (var index = 0; index < inputObj.Value.length; index++) {
            if (conObj === null) {
                conObj = EntityObject.$field(inputObj.ColumnName).$eq(inputObj.Value[index]);
            } else {
                conObj = conObj.$or(EntityObject.$field(inputObj.ColumnName).$eq(inputObj.Value[index]));
            }
        }
        return conObj;
    }
var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var condition = viewData.Condition;
        var orderBy = viewData.OrderBy;
        var projection = viewData.Projection;
        var limit = viewData.Limit;
        var TimeZone = viewData.TimeZone;
        var Zone = viewData.Zone;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntityQuery = EntityObject.$query();
                if (condition !== undefined && condition !== null) {
                    var conObj = null;
                    var flag = true;
                    for (var cond in condition) {
                        conObj = EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value).$not();
                    }
                    oEntityQuery = oEntityQuery.$where(conObj);
                }
                if (orderBy !== undefined && orderBy !== null) {
                    var orderArr = [];
                    for (var order in orderBy) {
                        if (orderBy[order].Desc === true) {
                            orderArr[orderArr.length] = {
                                $by: EntityObject.$field(orderBy[order].ColumnName),
                                $desc: true
                            };
                        } else {
                            orderArr[orderArr.length] = {
                                $by: EntityObject.$field(orderBy[order].ColumnName)
                            };
                        }
                    }
                    switch (orderArr.length) {
                        case 1:
                            oEntityQuery = oEntityQuery.$order(orderArr[0]);
                            break;
                        case 2:
                            oEntityQuery = oEntityQuery.$order(orderArr[0], orderArr[1]);
                            break;
                        case 3:
                            oEntityQuery = oEntityQuery.$order(orderArr[0], orderArr[1], orderArr[2]);
                            break;
                        case 4:
                            oEntityQuery = oEntityQuery.$order(orderArr[0], orderArr[1], orderArr[2], orderArr[3]);
                            break;
                        default:
                            break;
                    }
                }
                if (projection !== undefined && projection !== null) {
                    oEntityQuery = oEntityQuery.$project(projection);
                } else {
                    oEntityQuery = oEntityQuery.$defaultProject();
                }
                if (TimeZone !== undefined && TimeZone !== null) {
                    for (var i = 0; i < TimeZone.length; i++) {
                        var columnName = TimeZone[i].ColumnName.toString();
                        switch (columnName) {
                            case "CreationTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CreationTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ModifiedTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ModifiedTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "PlannedCompletionDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "PlannedCompletionDate": EntityObject.OrderItemObj.OrderKey.PlannedCompletionDate.$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "OpenedAt":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "OpenedAt": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ClosedAt":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ClosedAt": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "HoldTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "HoldTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ReleaseTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ReleaseTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ScrapTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ScrapTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ConsumptionStartTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ConsumptionStartTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ConsumptionEndTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ConsumptionEndTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "DataCollectedTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "DataCollectedTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            default:
                                break;
                        }
                    }
                }
                if (limit !== undefined && limit !== null) {
                    oEntityQuery = oEntityQuery.$limit(limit);
                } else {
                    oEntityQuery = oEntityQuery.$limit(500);
                }
                var oEntity = oEntityQuery.$execute();
                $.trace.debug("Final Result=" + JSON.stringify(oEntity));
                if (oEntity === {}) {
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify({}));
                } else {
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify(oEntity));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name");
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Name is null or empty");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}