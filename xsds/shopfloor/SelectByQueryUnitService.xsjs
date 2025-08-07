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
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + sEntityName, {}, {
                $schemaName: viewData.schemaName
            });
            if (unitNumber !== undefined) {
                var UnitObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "Unit", {}, {
                    $schemaName: viewData.schemaName
                });
                var oUnit = UnitObject.$find({
                    UnitNumber: unitNumber
                });
                if (oUnit !== null) {
                    condition[condition.length] = {
                        ColumnName: "UnitKey.UnitKey",
                        Value: oUnit.UnitKey,
                        ConType: "and"
                    };
                }
            }
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntityQuery = EntityObject.$query();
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