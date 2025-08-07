sap.ui.jsview("com.atachi.base.designer.manufacturer.manufacturer_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.manufacturer.manufacturer_explore";
    },
    createContent: function(oController) {
        var trxModel = new sap.ui.model.json.JSONModel();
        var manufacturerModel = new sap.ui.model.json.JSONModel();
        var manufacturerDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        manufacturerDataTable.setWidth("680px");
        var manufacturerMapCols = null;
        var modelTrxCols = null;
        var oSearch = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By Manufacturer Name:",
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
        oAttributeMapData.cdsName = cdsName
        $.ajax({
            type		: "POST",
            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(oAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete	: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success		: function(data) {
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
        manufacturerDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var manufacturerKeyParam = manufacturerModel.getProperty("ManufacturerName", selectedRow) + "__" + manufacturerModel.getProperty("AddressType", selectedRow);
            console.log('manufacturerKeyParam-' + manufacturerKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: manufacturerKeyParam
            }];
            viewModelTransactionData.OrderBy = [{
                ColumnName: "TransactionTime",
                Desc: true
            }];
            viewModelTransactionData.TimeZone = [{
                ColumnName: "TransactionTime"
            }];
            viewModelTransactionData.schemaName = schemaPackName;
            viewModelTransactionData.cdsName = cdsName
            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewModelTransactionData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success		: function(trxData) {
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
            Value: "Manufacturer"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName = cdsName;
        $.ajax({
            type		: "POST",
            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(viewAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete	: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                manufacturerMapCols = data;
                console.log(manufacturerMapCols.length);
                if (manufacturerMapCols.length > 5) {
                    manufacturerDataTable.setWidth(170 * manufacturerMapCols.length + "px");
                } else {
                    manufacturerDataTable.setWidth("680px");
                }
                for (var index = 0; manufacturerMapCols.length > index; index++) {
                    if (manufacturerMapCols[index].UserAttribute == null || manufacturerMapCols[index].UserAttribute == "") {
                        manufacturerMapCols[index].UserAttribute = manufacturerMapCols[index].ApplicationAttribute;
                    }
                }
                var viewData = {};
                viewData.EntityName = "Manufacturer";
                viewData.Condition = {};
                viewData.Projection = {
                    ManufacturerName: true,
                    AddressType: true,
                    AddressLine1: true,
                    AddressLine2: true,
                    City: true,
                    State: true,
                    ZIP: true,
                    Country: true,
                    EmailId: true,
                    PhoneNumber: true,
                    AttributeSetColumn: ATTR_SET_PROJECTION
                };
                viewData.OrderBy = [{
                    ColumnName: "ManufacturerName",
                    Desc: false
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(viewData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete	: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        manufacturerModel.setData({
                            manufacturerMapCols: manufacturerMapCols,
                            manufacturerRows: data
                        });
                        console.log("ApplicationUser===>", manufacturerMapCols, data);
                        manufacturerDataTable.setModel(manufacturerModel);
                        manufacturerDataTable.bindAggregation("columns", "/manufacturerMapCols", function(sId, oContext) {
                            var textTF = new sap.ui.commons.TextField();
                            var sColumnId = oContext.getProperty("ApplicationAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{UserAttribute}",
                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                sortProperty: sColumnId,
                                filterProperty: sColumnId
                            });
                        });
                        manufacturerDataTable.bindRows("/manufacturerRows");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "Manufacturer";
            viewData.Condition = {};
            viewData.Projection = {
                ManufacturerName: true,
                AddressType: true,
                AddressLine1: true,
                AddressLine2: true,
                City: true,
                State: true,
                ZIP: true,
                Country: true,
                EmailId: true,
                PhoneNumber: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewData.OrderBy = [{
                ColumnName: "ManufacturerName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            viewData.Limit = 500;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    manufacturerModel.setData({
                        manufacturerMapCols: manufacturerMapCols,
                        manufacturerRows: data
                    });
                    manufacturerDataTable.setModel(manufacturerModel);
                    manufacturerDataTable.bindRows("/manufacturerRows");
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
            viewFilterData.EntityName = "Manufacturer";
            viewFilterData.Condition = [{
                ColumnName: "ManufacturerName",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                ManufacturerName: true,
                AddressType: true,
                AddressLine1: true,
                AddressLine2: true,
                City: true,
                State: true,
                ZIP: true,
                Country: true,
                EmailId: true,
                PhoneNumber: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewFilterData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    manufacturerModel.setData({
                        manufacturerMapCols: manufacturerMapCols,
                        manufacturerRows: data
                    });
                    manufacturerDataTable.setModel(manufacturerModel);
                    manufacturerDataTable.bindRows("/manufacturerRows");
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
        oLayout2.createRow(manufacturerDataTable);
        return oLayout2;
    }
});