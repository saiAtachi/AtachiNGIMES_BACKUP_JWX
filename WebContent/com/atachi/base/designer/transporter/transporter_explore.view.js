sap.ui.jsview("com.atachi.base.designer.transporter.transporter_explore", {
    			getControllerName: function() {
    				return "com.atachi.base.designer.transporter.transporter_explore";
    			},
    		createContent: function(oController) {
			        var trxModel             = new sap.ui.model.json.JSONModel();
			        var transporterModel     = new sap.ui.model.json.JSONModel();
			        var transporterDataTable = new sap.ui.table.DataTable({
			            visibleRowCount: 5,
			            selectionMode: sap.ui.table.SelectionMode.Single
			        });
			        
			        transporterDataTable.setWidth("680px");
			        var transporterMapCols 	= null;
			        var modelTrxCols 		= null;
			        var oSearch 			= null;
			        
			        var searchLabel = new sap.ui.commons.Label({
			            text: "Search By Transporter Name:",
			        });
			        
			        oSearch = new sap.ui.commons.SearchField({
			            enableListSuggest	: false,
			            enableClear			: true,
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
			        
			        // this view is use to load model transaction column name of transporter.
			        var oAttributeMapData 			= {};
			        oAttributeMapData.EntityName 	= "AttributeMap";
			        oAttributeMapData.Condition 	= [{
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
				            complete	: function(data) {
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
				                if (response.responseText.indexOf('<html>') == -1) 
				                	ServerResponse.setText(JSON.stringify(response.responseText));
				                else ServerResponse.setText("Invalid Service Name");
				            },
			        });
			
			        // this function is use to attach data into transporter table.
			        transporterDataTable.attachRowSelect(function(event) {
			            var selectedRow = event.getParameter("rowContext");
			            console.log('selectedRow-' + selectedRow);
			            var transporterKeyParam = transporterModel.getProperty("TransporterName", selectedRow) + "__" + transporterModel.getProperty("AddressType", selectedRow);
			            console.log('transporterKeyParam-' + transporterKeyParam);
			            var viewModelTransactionData = {};
			            viewModelTransactionData.EntityName = "ModelTransaction";
			            viewModelTransactionData.Condition = [{
			                ColumnName: "EntityKey",
			                Value: transporterKeyParam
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
				                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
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
				                    if (response.responseText.indexOf('<html>') == -1) 
				                    	ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
			            });
			        });
			
			        // this view is use to load column name of transporter.    
			        var viewAttributeMapData 		= {};
			        viewAttributeMapData.EntityName = "AttributeMap";
			        viewAttributeMapData.Condition 	= [{
			            ColumnName: "ObjectType",
			            Value: "Transporter"
			        }];
			        viewAttributeMapData.schemaName = schemaPackName;
			        viewAttributeMapData.cdsName    = cdsName;
			        
			        $.ajax({
				            type		: "POST",
				            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				            contentType	: "application/json",
				            data		: JSON.stringify(viewAttributeMapData),
				            dataType	: "json",
				            beforeSend: function(data) {
				                sap.ui.core.BusyIndicator.show(0);
				            },
				            complete: function(data) {
				                sap.ui.core.BusyIndicator.hide();
				            },
				            success: function(data) {
				                transporterMapCols = data;
				                console.log(transporterMapCols.length);
				                if (transporterMapCols.length > 5) {
				                    transporterDataTable.setWidth(170 * transporterMapCols.length + "px");
				                } else {
				                    transporterDataTable.setWidth("680px");
				                }
				                for (var index = 0; transporterMapCols.length > index; index++) {
				                    if (transporterMapCols[index].UserAttribute == null || transporterMapCols[index].UserAttribute == "") {
				                        transporterMapCols[index].UserAttribute = transporterMapCols[index].ApplicationAttribute;
				                    }
				                }
				                
				                // this view is use to load transporter attributes into table.
				                var viewData = {};
				                viewData.EntityName = "Transporter";
				                viewData.Condition  = {};
				                viewData.Projection = {
				                    TransporterName		: true,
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
				                    ColumnName: "TransporterName",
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
					                    success	: function(data) {
					                        transporterModel.setData({
					                            transporterMapCols: transporterMapCols,
					                            transporterRows: data
					                        });
					                        console.log("ApplicationUser===>", transporterMapCols, data);
					                        transporterDataTable.setModel(transporterModel);
					                        transporterDataTable.bindAggregation("columns", "/transporterMapCols", function(sId, oContext) {
					                            var textTF = new sap.ui.commons.TextField();
					                            var sColumnId = oContext.getProperty("ApplicationAttribute");
					                            return new sap.ui.table.Column(sId, {
					                                label: "{UserAttribute}",
					                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
					                                sortProperty: sColumnId,
					                                filterProperty: sColumnId
					                            });
					                        });
					                        transporterDataTable.bindRows("/transporterRows");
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
			        
			        function loadAppUserData() {
			            var viewData = {};
			            viewData.EntityName = "Transporter";
			            viewData.Condition = {};
			            viewData.Projection = {
			                TransporterName	: true,
			                AddressType		: true,
			                AddressLine1	: true,
			                AddressLine2	: true,
			                City			: true,
			                State			: true,
			                ZIP				: true,
			                Country			: true,
			                EmailId			: true,
			                PhoneNumber		: true,
			                AttributeSetColumn: ATTR_SET_PROJECTION
			            };
			            viewData.OrderBy = [{
			                ColumnName: "TransporterName",
			                Desc: false
			            }];
			            viewData.Limit = 500;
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
				                    transporterModel.setData({
				                        transporterMapCols: transporterMapCols,
				                        transporterRows: data
				                    });
				                    transporterDataTable.setModel(transporterModel);
				                    transporterDataTable.bindRows("/transporterRows");
				                },
				                error: function(response) {
				                    console.log("Request Failed==>", response);
				                    if (response.responseText.indexOf('<html>') == -1)
				                    	ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
			            });
			        }
			        
			        function loadAppUserDataFilter(filterValue) {
			            var viewFilterData 			= {};
			            viewFilterData.EntityName 	= "Transporter";
			            viewFilterData.Condition 	= [{
			                ColumnName: "TransporterName",
			                Value: filterValue,
			                ConType: "like"
			            }];
			            viewFilterData.Projection = {
			                TransporterName	: true,
			                AddressType		: true,
			                AddressLine1	: true,
			                AddressLine2	: true,
			                City			: true,
			                State			: true,
			                ZIP				: true,
			                Country			: true,
			                EmailId			: true,
			                PhoneNumber		: true,
			                AttributeSetColumn: ATTR_SET_PROJECTION
			            };
			            viewFilterData.schemaName = schemaPackName;
			            viewFilterData.cdsName    = cdsName;
			            
			            $.ajax({
				                type		: "POST",
				                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				                contentType	: "application/json",
				                data		: JSON.stringify(viewFilterData),
				                dataType	: "json",
				                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
				                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
				                success		: function(data) {
				                    transporterModel.setData({
				                        transporterMapCols: transporterMapCols,
				                        transporterRows: data
				                    });
				                    transporterDataTable.setModel(transporterModel);
				                    transporterDataTable.bindRows("/transporterRows");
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
			        oLayout2.createRow(transporterDataTable);
			        return oLayout2;
    }
});