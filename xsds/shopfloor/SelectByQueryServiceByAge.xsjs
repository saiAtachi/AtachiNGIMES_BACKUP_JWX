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
        var unitNumber = viewData.UnitNumber;
        var match = viewData.Match;
        var columnName;
        var TimeZone = viewData.TimeZone;
        var Zone = viewData.Zone;
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + sEntityName, {}, {
                $schemaName: viewData.schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntityQuery = EntityObject.$query();
                if (match !== undefined && match !== null) {
                    oEntityQuery = oEntityQuery.$matching(match);
                }
                if (condition !== undefined && condition !== null) {
                    var conObj = null;
                    var flag = true;
                    for (var cond in condition) {
                        if (condition[cond].ConType === "like")
                            if (conObj === null) {
                                conObj = EntityObject.$field(condition[cond].ColumnName).$like(condition[cond].Value);
                            } else {
                                conObj = conObj.$and(EntityObject.$field(condition[cond].ColumnName).$like(condition[cond].Value));
                            }
                        else {
                            if (flag) {
                                if (condition[cond].Value instanceof Array) {
                                    conObj = iterateArray(conObj, condition[cond]);
                                } else {
                                    conObj = EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value);
                                }
                                flag = false;
                            } else if (condition[cond].ConType === "or") {
                                if (condition[cond].Value instanceof Array) {
                                    conObj = iterateArray(conObj, condition[cond]);
                                } else {
                                    conObj = conObj.$or(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value));
                                }
                            } else {
                                if (condition[cond].Value instanceof Array) {
                                    conObj = iterateArray(conObj, condition[cond]);
                                } else {
                                    conObj = conObj.$and(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value));
                                }
                            }
                        }
                    }
                    oEntityQuery = oEntityQuery.$where(conObj);
                }
                //	var AgeValue = EntityObject.CreationTime.$prefixOp("DAYS_BETWEEN",new Date());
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
                /*oEntityQuery.$order({
                     $by:AvgValue,
                     $desc: true
                 });*/
                if (projection !== undefined && projection !== null) {
                    oEntityQuery = oEntityQuery.$project(projection).$addFields({
                        "Age": EntityObject.CreationTime.$prefixOp("DAYS_BETWEEN", new Date())
                    });
                    if (TimeZone !== undefined && TimeZone !== null)
                        for (var i = 0; i < TimeZone.length; i++) {
                            columnName = TimeZone[i].ColumnName.toString();
                            switch (columnName) {
                                case "CreationTime":
                                    oEntityQuery = oEntityQuery.$addFields({
                                        "CreationTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                    });
                                    // oEntityQuery = oEntityQuery.$project(projection).$addFields({ "Age": EntityObject.CreationTime.$prefixOp("DAYS_BETWEEN",new Date())});
                                    break;
                                case "PlannedCompletionDate":
                                    oEntityQuery = oEntityQuery.$addFields({
                                        "PlannedCompletionDate": EntityObject.UnitKey.OrderItemObj.OrderKey.PlannedCompletionDate.$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                    });
                                    // oEntityQuery = oEntityQuery.$project(projection).$addFields({ "Age": EntityObject.CreationTime.$prefixOp("DAYS_BETWEEN",new Date())});
                                    break;
                                default:
                                    break;
                            }
                        }
                } else {
                    oEntityQuery = oEntityQuery.$defaultProject();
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