sap.ui.jsview("com.atachi.base.designer.transpoter.transpoter_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.transpoter.transpoter_explore";
    },
    createContent: function(oController) {
        var trxModel = new sap.ui.model.json.JSONModel();
        var transpoterModel = new sap.ui.model.json.JSONModel();
        var transpoterDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        transpoterDataTable.setWidth("680px");
        var transpoterMapCols = null;
        var modelTrxCols = null;
        var oSearch = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By Transporter Name:",
        });
        // this function is use to search transpoter.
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
        // this view is use to load model transaction column name of transpoter.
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
            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(oAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
            complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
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
                if (response.responseText.indexOf('<html>') == -1)
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
     
        // this function is use to attach data into transpoter table.
        transpoterDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var transpoterKeyParam = transpoterModel.getProperty("TranspoterName", selectedRow) + "__" + transpoterModel.getProperty("AddressType", selectedRow);
            console.log('transpoterKeyParam-' + transpoterKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: transpoterKeyParam
            }];
            viewModelTransactionData.OrderBy = [{
                ColumnName: "TransactionTime",
                Desc: true
            }];
            viewModelTransactionData.TimeZone = [{
                ColumnName: "TransactionTime"
            }];
            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewModelTransactionData.schemaName = schemaPackName;
            viewModelTransactionData.cdsName    = cdsName;
            
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewModelTransactionData),
                dataType	: "json",
                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete: function(data) {sap.ui.core.BusyIndicator.hide();},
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
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });

        // this view is use to load column name of transpoter.    
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "Transpoter"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName    = cdsName;
        
        $.ajax({
            type		: "POST",
            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(viewAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
            complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
            success		: function(data) {
                transpoterMapCols = data;
                console.log(transpoterMapCols.length);
                if (transpoterMapCols.length > 5) {
                    transpoterDataTable.setWidth(170 * transpoterMapCols.length + "px");
                } else {
                    transpoterDataTable.setWidth("680px");
                }
                for (var index = 0; transpoterMapCols.length > index; index++) {
                    if (transpoterMapCols[index].UserAttribute == null || transpoterMapCols[index].UserAttribute == "") {
                        transpoterMapCols[index].UserAttribute = transpoterMapCols[index].ApplicationAttribute;
                    }
                }
                
                // this view is use to load transpoter attributes into table.
                var viewData = {};
                viewData.EntityName = "Transpoter";
                viewData.Condition = {};
                viewData.Projection = {
                    TranspoterName: true,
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
                    ColumnName: "TranspoterName",
                    Desc: false
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName    = cdsName;
                
                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(viewData),
                    dataType	: "json",
                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success		: function(data) {
                        transpoterModel.setData({
                            transpoterMapCols: transpoterMapCols,
                            transpoterRows: data
                        });
                        console.log("ApplicationUser===>", transpoterMapCols, data);
                        transpoterDataTable.setModel(transpoterModel);
                        transpoterDataTable.bindAggregation("columns", "/transpoterMapCols", function(sId, oContext) {
                            var textTF = new sap.ui.commons.TextField();
                            var sColumnId = oContext.getProperty("ApplicationAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{UserAttribute}",
                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                sortProperty: sColumnId,
                                filterProperty: sColumnId
                            });
                        });
                        transpoterDataTable.bindRows("/transpoterRows");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) 
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1)
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // this function is use to load  transpoter data.
        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "Transpoter";
            viewData.Condition = {};
            viewData.Projection = {
                TranspoterName		: true,
                AddressType			: true,
                AddressLine1		: true,
                AddressLine2		: true,
                City				: true,
                State				: true,
                ZIP					: true,
                Country				: true,
                EmailId				: true,
                PhoneNumber			: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewData.OrderBy = [{
                ColumnName: "TranspoterName",
                Desc: false
            }];
            viewData.Limit = 500;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;

            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    transpoterModel.setData({
                        transpoterMapCols: transpoterMapCols,
                        transpoterRows: data
                    });
                    transpoterDataTable.setModel(transpoterModel);
                    transpoterDataTable.bindRows("/transpoterRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to load selected transpoter data
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "Transpoter";
            viewFilterData.Condition = [{
                ColumnName: "TranspoterName",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                TranspoterName: true,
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
            viewFilterData.cdsName    = cdsName;

            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewFilterData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    transpoterModel.setData({
                        transpoterMapCols: transpoterMapCols,
                        transpoterRows: data
                    });
                    transpoterDataTable.setModel(transpoterModel);
                    transpoterDataTable.bindRows("/transpoterRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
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
        oLayout2.createRow(transpoterDataTable);
        return oLayout2;
    }
});