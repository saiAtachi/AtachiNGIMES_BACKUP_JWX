sap.ui.jsview("com.atachi.base.designer.bmritem.bmritem_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.bmritem.bmritem_explore";
    },
    createContent: function(oController) {
        var trxModel 		 = new sap.ui.model.json.JSONModel();
        var bmritemModel	 = new sap.ui.model.json.JSONModel();
        var bmritemDataTable = new sap.ui.table.DataTable({

            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single

        });
        bmritemDataTable.setWidth("680px");
        var bmritemMapCols = null;
        var modelTrxCols   = null;
        var oSearch        = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By BmrItem Name:",
        });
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
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "AttributeMap";
        oAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value     : "ModelTransaction"
        }];
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName    = cdsName;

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
        bmritemDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var bmritemKeyParam = bmritemModel.getProperty("BmrItemName", selectedRow);
            console.log('bmritemKeyParam-' + bmritemKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value     : bmritemKeyParam
            }, ];
            viewModelTransactionData.OrderBy = [{
                ColumnName: "TransactionTime",
                Desc      : true
            }];
            viewModelTransactionData.TimeZone = [{
                ColumnName: "TransactionTime"
            }];
            viewModelTransactionData.Zone       = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewModelTransactionData.schemaName = schemaPackName;
            viewModelTransactionData.cdsName    = cdsName;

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
                success			: function(trxData) {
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
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value     : "BmrItem"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName    = cdsName;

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
            success			: function(data) {
                bmritemMapCols = data;
                console.log(bmritemMapCols.length);
                if (bmritemMapCols.length > 5) {
                    bmritemDataTable.setWidth(170 * bmritemMapCols.length + "px");
                } else {
                    bmritemDataTable.setWidth("680px");
                }
                for (var index = 0; bmritemMapCols.length > index; index++) {
                    if (bmritemMapCols[index].UserAttribute == null || bmritemMapCols[index].UserAttribute == "") {
                        bmritemMapCols[index].UserAttribute = bmritemMapCols[index].ApplicationAttribute;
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
        function loadAppUserData() {
                var viewData        = {};
                viewData.EntityName = "BmrItem";
                viewData.Condition  = {};
                viewData.Projection = {
                    BmrItemName: true,
                    BmrName: {
                        BmrName: true
                    },
                    OperationName: true,
                    WorkInstructionName1: true,
                    WorkInstructionName2: true,
                    EquipmentName1: true,
                    EquipmentName2: true,
                    DCSName1: true,
                    DCSName2: true,
                    LCC1: true,
                    LCC2: true,
                    LCC3: true,
                    YCR1: true,
                    YCR2: true,
                    YCR3: true,
                    PDS1: true,
                    PDS2: true,
                    PDS3: true,
                    FileName: true,
                    FileName: true,
                    FileName1: true,
                    FileData1: true,
                    AttributeSetColumn: ATTR_SET_PROJECTION
                };
                viewData.OrderBy = [{
                    ColumnName: "BmrItemName",
                    Desc: false
                }];
                viewData.Limit      = 500;
                viewData.schemaName = schemaPackName;
                viewData.cdsName    = cdsName;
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
                        bmritemModel.setData({
                            bmritemMapCols: bmritemMapCols,
                            rows: data
                        });
                        console.log("BmrItem===>", bmritemMapCols, data);
                        bmritemDataTable.setModel(bmritemModel);
                        bmritemDataTable.bindAggregation("columns", "/bmritemMapCols", function(sId, oContext) {
                            var textTF    = new sap.ui.commons.TextField();
                            var sColumnId = oContext.getProperty("ApplicationAttribute");
                            return new sap.ui.table.Column(sId, {
                                label         : "{UserAttribute}",
                                template      : textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                sortProperty  : sColumnId,
                                filterProperty: sColumnId
                            });
                        });
                        bmritemDataTable.bindRows("/rows");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "BmrItem";
            viewFilterData.Condition = [{
                ColumnName: "BmrItemName",
                Value     : filterValue,
                ConType   : "like"
            }];
            viewFilterData.Projection = {
                BmrItemName: true,
                BmrName: {
                    BmrName: true
                },
                OperationName: true,
                WorkInstructionName1: true,
                WorkInstructionName2: true,
                EquipmentName1: true,
                EquipmentName2: true,
                DCSName1: true,
                DCSName2: true,
                LCC1: true,
                LCC2: true,
                LCC3: true,
                YCR1: true,
                YCR2: true,
                YCR3: true,
                PDS1: true,
                PDS2: true,
                PDS3: true,
                FileName: true,
                FileName: true,
                FileName1: true,
                FileData1: true,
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
                    bmritemModel.setData({
                        bmritemMapCols: bmritemMapCols,
                        rows: data
                    });
                    bmritemDataTable.setModel(bmritemModel);
                    bmritemDataTable.bindRows("/rows");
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
            width: 'auto'
        });
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width      : '480px',
            columns    : 2,
            widths     : ['150px', '240px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(bmritemDataTable);
        return oLayout2;
    }
});