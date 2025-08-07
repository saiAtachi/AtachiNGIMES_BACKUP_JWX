sap.ui.jsview("com.atachi.base.designer.configuration.configuration_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.configuration.configuration_explore";
    },
    createContent: function(oController) {
        var trxModel = new sap.ui.model.json.JSONModel();
        var configurationModel = new sap.ui.model.json.JSONModel();
        var configurationDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        configurationDataTable.setWidth("680px");
        var configurationMapCols = null;
        var modelTrxCols = null;
        var oSearch = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By Configuration Name:",
        });
      
        oSearch = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear: true,
            startSuggestion: 0,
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
            Value: "ModelTransaction"
        }];
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName    = cdsName;
        $.ajax({
            type		: "POST",
            url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(oAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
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
        configurationDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var configurationKeyParam = configurationModel.getProperty("ConfigurationName", selectedRow);
            console.log('configurationKeyParam-' + configurationKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: configurationKeyParam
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
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewModelTransactionData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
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
      
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "Configuration"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName    = cdsName;
        $.ajax({
            type		: "POST",
            url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(viewAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                configurationMapCols = data;
                console.log(configurationMapCols.length);
                if (configurationMapCols.length > 5) {
                    configurationDataTable.setWidth(170 * configurationMapCols.length + "px");
                } else {
                    configurationDataTable.setWidth("680px");
                }
                for (var index = 0; configurationMapCols.length > index; index++) {
                    if (configurationMapCols[index].UserAttribute == null || configurationMapCols[index].UserAttribute == "") {
                        configurationMapCols[index].UserAttribute = configurationMapCols[index].ApplicationAttribute;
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
            var viewData = {};
            viewData.EntityName = "Configuration";
            viewData.Condition = {};
            viewData.Projection = {
                ConfigurationName: true,
                ConfigurationDescription: true,
                ConfigurationStatus: true,
                EnforceCertification: true,
                ESignature: true,
                NCR: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewData.OrderBy = [{
                ColumnName: "ConfigurationName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName
            viewData.Limit = 500;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    configurationModel.setData({
                        configurationMapCols: configurationMapCols,
                        rows: data
                    });
                    console.log("Configuration===>", configurationMapCols, data);
                    configurationDataTable.setModel(configurationModel);
                    configurationDataTable.bindAggregation("columns", "/configurationMapCols", function(sId, oContext) {
                        var textTF = new sap.ui.commons.TextField();
                        var sColumnId = oContext.getProperty("ApplicationAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{UserAttribute}",
                            template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                            sortProperty: sColumnId,
                            filterProperty: sColumnId
                        });
                    });
                    configurationDataTable.bindRows("/rows");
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
            viewFilterData.EntityName = "Configuration";
            viewFilterData.Condition = [{
                ColumnName: "ConfigurationName",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                ConfigurationName: true,
                ConfigurationDescription: true,
                ConfigurationStatus: true,
                EnforceCertification: true,
                ESignature: true,
                NCR: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName = cdsName
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewFilterData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    configurationModel.setData({
                        configurationMapCols: configurationMapCols,
                        rows: data
                    });
                    configurationDataTable.setModel(configurationModel);
                    configurationDataTable.bindRows("/rows");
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
            width: '480px',
            columns: 2,
            widths: ['150px', '240px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(configurationDataTable);
        return oLayout2;
    }
});