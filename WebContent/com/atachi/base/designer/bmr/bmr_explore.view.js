sap.ui.jsview("com.atachi.base.designer.bmr.bmr_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.bmr.bmr_explore";
    },
    createContent: function(oController) {
        var trxModel     = new sap.ui.model.json.JSONModel();
        var bmrModel     = new sap.ui.model.json.JSONModel();
        var bmrDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode  : sap.ui.table.SelectionMode.Single
        });
        bmrDataTable.setWidth("680px");
        var bmrMapCols   = null;
        var modelTrxCols = null;
        var oSearch      = null;
        var searchLabel  = new sap.ui.commons.Label({
            text: "Search By Bmr Name:",
        });
        // this function is use to search result.
        oSearch = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear      : true,
            startSuggestion  : 0,
            search: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    loadAppUserDataFilter(filterValue + "%");
                } else {
                    loadAppUserData();
                }
            },
            suggest: function(oEvent) {
                var filterValue = oEvent.getParameter("value");
                if (filterValue != "") {
                    loadAppUserDataFilter(filterValue + "%");
                } else {
                    loadAppUserData();
                }
            }
        });
        // this view is use to load column name of model transaction.
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "AttributeMap";
        oAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value     : "ModelTransaction"
        }];
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName = cdsName;
        $.ajax({
            type			: "POST",
            url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType		: "application/json",
            data			: JSON.stringify(oAttributeMapData),
            dataType		: "json",
            beforeSend		: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete		: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success			: function(data) {
                modelTrxCols = data;
                for (var index = 0; modelTrxCols.length > index; index++) {
                    if (modelTrxCols[index].UserAttribute == null || modelTrxCols[index].UserAttribute == "") {
                        modelTrxCols[index].UserAttribute = modelTrxCols[index].ApplicationAttribute;
                    }
                }
                trxData = {};
                trxModel.setData({
                    trxRows: trxData,
                    trxCols: modelTrxCols
                });
                trxTable.setModel(trxModel);
                trxTable.bindAggregation("columns", "/trxCols", function(sId, oContext) {
                    var textTF = new sap.ui.commons.TextField();
                    textTF.setEditable(stringToBoolean(oContext.getProperty("ColumnEditType")));
                    return new sap.ui.table.Column(sId, {
                        label: "{UserAttribute}",
                        template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                    });
                });
                trxTable.bindRows("/trxRows");
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        bmrDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var bmrKeyParam = bmrModel.getProperty("BmrName", selectedRow);
            console.log('bmrKeyParam-' + bmrKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: bmrKeyParam
            }, ];
            viewModelTransactionData.OrderBy = [{
                ColumnName: "TransactionTime",
                Desc: true
            }];
            viewModelTransactionData.TimeZone = [{
                ColumnName: "TransactionTime"
            }];
            viewModelTransactionData.schemaName = schemaPackName;
            viewModelTransactionData.cdsName = cdsName;
            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewModelTransactionData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(trxData) {
                    trxModel.setData({
                        trxRows: trxData,
                        trxCols: modelTrxCols
                    });
                    console.log('trxModel-' + trxModel.getJSON());
                    trxTable.setModel(trxModel);
                    trxTable.bindRows("/trxRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
        // this view is use to load bmr column name.
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "Bmr"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName = cdsName;
        $.ajax({
            type			: "POST",
            url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType		: "application/json",
            data			: JSON.stringify(viewAttributeMapData),
            dataType		: "json",
            beforeSend		: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete		: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                bmrMapCols = data;
                console.log(bmrMapCols.length);
                if (bmrMapCols.length > 5) {
                    bmrDataTable.setWidth(170 * bmrMapCols.length + "px");
                } else {
                    bmrDataTable.setWidth("680px");
                }
                for (var index = 0; bmrMapCols.length > index; index++) {
                    if (bmrMapCols[index].UserAttribute == null || bmrMapCols[index].UserAttribute == "") {
                        bmrMapCols[index].UserAttribute = bmrMapCols[index].ApplicationAttribute;
                    }
                }
                loadAppUserData();
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // this function is use to load bmr data into table.
        function loadAppUserData() {
                var viewData = {};
                viewData.EntityName = "Bmr";
                viewData.Condition = {};
                viewData.Projection = {
                    BmrName: true,
                    WorkFlowName: true,
                    AttributeSetColumn: ATTR_SET_PROJECTION
                };
                viewData.OrderBy = [{
                    ColumnName: "BmrName",
                    Desc: false
                }];
                viewData.Limit = 500;
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        bmrModel.setData({
                            bmrMapCols: bmrMapCols,
                            rows: data
                        });
                        console.log("Bmr===>", bmrMapCols, data);
                        bmrDataTable.setModel(bmrModel);
                        bmrDataTable.bindAggregation("columns", "/bmrMapCols", function(sId, oContext) {
                            var textTF = new sap.ui.commons.TextField();
                            var sColumnId = oContext.getProperty("ApplicationAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{UserAttribute}",
                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                sortProperty: sColumnId,
                                filterProperty: sColumnId
                            });
                        });
                        bmrDataTable.bindRows("/rows");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            // this function is use to load selected bmr name data into table.
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "Bmr";
            viewFilterData.Condition = [{
                ColumnName: "BmrName",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                BmrName: true,
                WorkFlowName: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewFilterData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    bmrModel.setData({
                        bmrMapCols: bmrMapCols,
                        rows: data
                    });
                    bmrDataTable.setModel(bmrModel);
                    bmrDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width      : 'auto'
        });
        // this is use to set layout of search field 
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width      : '480px',
            columns    : 2,
            widths     : ['150px', '240px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(bmrDataTable);
        return oLayout2;
    }
});