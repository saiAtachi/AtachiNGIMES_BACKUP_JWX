sap.ui.jsview("com.atachi.base.designer.factory.factory_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.factory.factory_explore";
    },
    createContent: function(oController) {
        var trxModel			= new sap.ui.model.json.JSONModel();
        var factoryModel		= new sap.ui.model.json.JSONModel();
        var factoryDataTable	= new sap.ui.table.DataTable({
            visibleRowCount		: 5,
            selectionMode		: sap.ui.table.SelectionMode.Single
        });
        factoryDataTable.setWidth("680px");
        var factoryMapCols		= null;
        var modelTrxCols 		= null;
        var oSearch 			= null;
        var searchLabel 		= new sap.ui.commons.Label({
            text				: "Search By Factory Name:",
        });
        oSearch	= new sap.ui.commons.SearchField({
            enableListSuggest	: false,
            enableClear			: true,
            startSuggestion		: 0,
            search				: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    loadAppUserDataFilter(filterValue + "%");
                } else {
                    loadAppUserData();
                }
            },
            suggest			: function(oEvent) {
                var filterValue = oEvent.getParameter("value");
                if (filterValue != "") {
                    loadAppUserDataFilter(filterValue + "%");
                } else {
                    loadAppUserData();
                }
            }
        });
   
        var oAttributeMapData 				= {};
        oAttributeMapData.EntityName 		= "AttributeMap";
        oAttributeMapData.Condition 		= [{
            ColumnName	: "ObjectType",
            Value		: "ModelTransaction"
        }];
        oAttributeMapData.schemaName 		= schemaPackName;
        oAttributeMapData.cdsName 			= cdsName;
        $.ajax({
            type			: "POST",
            url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType		: "application/json",
            data			: JSON.stringify(oAttributeMapData),
            dataType		: "json",
            beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
            complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
            success			: function(data) {
                modelTrxCols = data;
                for (var index = 0; modelTrxCols.length > index; index++) {
                    if (modelTrxCols[index].UserAttribute == null || modelTrxCols[index].UserAttribute == "") {
                        modelTrxCols[index].UserAttribute = modelTrxCols[index].ApplicationAttribute;
                    }
                }
                trxData 	= {};
                trxModel.setData({
                    trxRows	: trxData,
                    trxCols	: modelTrxCols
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
            error	: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
       
        factoryDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var factoryKeyParam = factoryModel.getProperty("FactoryName", selectedRow);
            console.log('factoryKeyParam-' + factoryKeyParam);
            viewModelTransactionData 				= {};
            viewModelTransactionData.EntityName 	= "ModelTransaction";
            viewModelTransactionData.Condition 		= [{
                ColumnName	: "EntityKey",
                Value		: factoryKeyParam
            }];
            viewModelTransactionData.OrderBy 		= [{
                ColumnName	: "TransactionTime",
                Desc		: true
            }];
            viewModelTransactionData.TimeZone 		= [{
                ColumnName	: "TransactionTime"
            }];
            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewModelTransactionData.schemaName 	= schemaPackName;
            viewModelTransactionData.cdsName 		= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewModelTransactionData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(trxData) {
                    trxModel.setData({
                        trxRows	: trxData,
                        trxCols	: modelTrxCols
                    });
                    console.log('trxModel-' + trxModel.getJSON());
                    trxTable.setModel(trxModel);
                    trxTable.bindRows("/trxRows");
                },
                error			: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
        
        var viewAttributeMapData 			= {};
        viewAttributeMapData.EntityName 	= "AttributeMap";
        viewAttributeMapData.Condition 		= [{
            ColumnName	: "ObjectType",
            Value		: "Factory"
        }];
        viewAttributeMapData.schemaName 	= schemaPackName;
        viewAttributeMapData.cdsName 		= cdsName;

        $.ajax({
            type			: "POST",
            url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType		: "application/json",
            data			: JSON.stringify(viewAttributeMapData),
            dataType		: "json",
            beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
            complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
            success			: function(data) {
                factoryMapCols = data;
                console.log(factoryMapCols.length);
                if (factoryMapCols.length > 5) {
                    factoryDataTable.setWidth(170 * factoryMapCols.length + "px");
                } else {
                    factoryDataTable.setWidth("680px");
                }
                for (var index = 0; factoryMapCols.length > index; index++) {
                    if (factoryMapCols[index].UserAttribute == null || factoryMapCols[index].UserAttribute == "") {
                        factoryMapCols[index].UserAttribute = factoryMapCols[index].ApplicationAttribute;
                    }
                }
                
                var viewData 				= {};
                viewData.EntityName 		= "Factory";
                viewData.Condition 			= {};
                viewData.Projection 		= {
                    FactoryName			: true,
                    FactoryDescription	: true,
                    AttributeSetColumn	: ATTR_SET_PROJECTION
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "FactoryName",
                    Desc		: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        factoryModel.setData({
                            factoryMapCols: factoryMapCols,
                            factoryRows: data
                        });
                        console.log("ApplicationUser===>", factoryMapCols, data);
                        factoryDataTable.setModel(factoryModel);
                        factoryDataTable.bindAggregation("columns", "/factoryMapCols", function(sId, oContext) {
                            var textTF 		= new sap.ui.commons.TextField();
                            var sColumnId 	= oContext.getProperty("ApplicationAttribute");
                            return new sap.ui.table.Column(sId, {
                                label			: "{UserAttribute}",
                                template		: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                sortProperty	: sColumnId,
                                filterProperty	: sColumnId
                            });
                        });
                        factoryDataTable.bindRows("/factoryRows");
                    },
                    error		: function(response) {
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
                var viewData 				= {};
                viewData.EntityName 		= "Factory";
                viewData.Condition 			= {};
                viewData.Projection 		= {
                    FactoryName			: true,
                    FactoryDescription	: true,
                    AttributeSetColumn	: ATTR_SET_PROJECTION
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "FactoryName",
                    Desc		: false
                }];
                viewData.Limit 				= 500;
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        factoryModel.setData({
                            factoryMapCols	: factoryMapCols,
                            factoryRows		: data
                        });
                        factoryDataTable.setModel(factoryModel);
                        factoryDataTable.bindRows("/factoryRows");
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            
        function loadAppUserDataFilter(filterValue) {
                var viewFilterData 				= {};
                viewFilterData.EntityName 		= "Factory";
                viewFilterData.Condition 		= [{
                    ColumnName		: "FactoryName",
                    Value			: filterValue,
                    ConType			: "like"
                }];
                viewFilterData.Projection 		= {
                    FactoryName			: true,
                    FactoryDescription	: true,
                    AttributeSetColumn	: ATTR_SET_PROJECTION
                };
                viewFilterData.schemaName 		= schemaPackName;
                viewFilterData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewFilterData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        factoryModel.setData({
                            factoryMapCols	: factoryMapCols,
                            factoryRows		: data
                        });
                        factoryDataTable.setModel(factoryModel);
                        factoryDataTable.bindRows("/factoryRows");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            
        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed	: true,
            width		: 'auto'
        });
        // creating layout for search field.
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed	: true,
            width		: '480px',
            columns		: 2,
            widths		: ['140px', '240px']
        });
        
        oLayoutSearch.createRow(searchLabel, oSearch);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(factoryDataTable);
        return oLayout2;
    }
});