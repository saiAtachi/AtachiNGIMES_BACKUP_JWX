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
                        if (condition[cond].ConType === "like")
                            if (conObj === null) {
                                conObj = EntityObject.$field(condition[cond].ColumnName).$like(condition[cond].Value);
                            } else {
                                conObj = conObj.$and(EntityObject.$field(condition[cond].ColumnName).$like(condition[cond].Value));
                            } else {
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
                            case "Date":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "Date": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                            case "ManufacturedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ManufacturedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "RecievedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "RecievedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "ExpiryDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ExpiryDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "Expirydate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "Expirydate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "CompletionDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CompletionDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "ReceiptDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ReceiptDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "ApprovedDateTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ApprovedDateTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "DeniedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "DeniedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ManufacturingDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ManufacturingDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "UtcDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "UtcDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "NextUtcDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "NextUtcDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "DeliveryDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "DeliveryDate": EntityObject.$field(columnName).$prefixOp("TO_VARCHAR")
                                });
                                break;
                            case "CustomerOrderDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CustomerOrderDate": EntityObject.$field(columnName).$prefixOp("TO_VARCHAR")
                                });
                                break;
                            case "MaintenanceStartTimeUTC":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "MaintenanceStartTimeUTC": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "MaintenanceEndTimeUTC":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "MaintenanceEndTimeUTC": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "AdjustmentDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "AdjustmentDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "TransactionTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "TransactionTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "RequestedTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "RequestedTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ActionCompletedTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ActionCompletedTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "DateandTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "DateandTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "FinishTimeStamp":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "FinishTimeStamp": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "StartTimeStamp":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "StartTimeStamp": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "CreatedTimeStamp":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CreatedTimeStamp": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ObsoletedTimeStamp":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ObsoletedTimeStamp": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "AuthorizedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "AuthorizedDate": EntityObject.$field(columnName).$prefixOp("TO_VARCHAR")
                                });
                                break;
                            case "SampledDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "SampledDate": EntityObject.$field(columnName).$prefixOp("TO_VARCHAR")
                                });
                                break;
                            case "creation_time":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "creation_time": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "Last_Modified_time":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "Last_Modified_time": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "last_Modified_time":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "last_Modified_time": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ModifiedDateTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ModifiedDateTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ExpirationDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ExpirationDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "CreatedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CreatedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ApprovedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ApprovedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ReviewedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ReviewedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "DownloadedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "DownloadedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ModifiedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ModifiedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "CreatedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CreatedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "RequestedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "RequestedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ProblemRaisedDateTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ProblemRaisedDateTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ResolvedDateTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ResolvedDateTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "UpdatedDateTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "UpdatedDateTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "LastModifiedTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "LastModifiedTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ERP_ReceivedTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ERP_ReceivedTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ReOpenTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ReOpenTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "CloseTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CloseTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "RemovalTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "RemovalTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "AddTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "AddTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "RemovalBoxTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "RemovalBoxTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ActionDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ActionDate": EntityObject.$field(columnName).$prefixOp("TO_VARCHAR")
                                });
                                break;
                            case "ConsumptionTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ConsumptionTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "PlanCreationTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "PlanCreationTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ContextEndTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ContextEndTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ContextStartTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ContextStartTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "CollectedOn":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CollectedOn": EntityObject.$field(columnName).$prefixOp("TO_VARCHAR")
                                });
                                break;
                            case "ClosedTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ClosedTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "OpenTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "OpenTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "LastLoginTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "LastLoginTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "LastLogoutTime":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "LastLogoutTime": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ReSampleDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ReSampleDate": EntityObject.$field(columnName).$prefixOp("TO_VARCHAR")
                                });
                                break;
                            case "Mfgdate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "Mfgdate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "Sampleddate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "Sampleddate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "Expirydate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "Expirydate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "ReceiptDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "ReceiptDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "CompletionDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CompletionDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "UpdatedTimeDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "UpdatedTimeDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", '.')
                                });
                                break;
                            case "DeletedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "DeletedDate": EntityObject.$field(columnName).$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
                                });
                                break;
                            case "POCreatedDate":
                                oEntityQuery = oEntityQuery.$addFields({
                                    "CreatedDate": EntityObject.$field("CreatedDate").$prefixOp("UTCTOLOCAL", Zone).$prefixOp("TO_VARCHAR").$prefixOp("SUBSTR_BEFORE", ' ')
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