sap.ui.jsview("com.atachi.base.designer.production_line.production_line_explore", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.production_line.production_line_explore";
    		},
    		
      createContent: function(oController) {
    	
		        var trxModel 				= new sap.ui.model.json.JSONModel();
		        var productionLineModel 	= new sap.ui.model.json.JSONModel();
		        var productionLineDataTable = new sap.ui.table.DataTable({
		            visibleRowCount: 5,
		            selectionMode: sap.ui.table.SelectionMode.Single
		        });
		        
		        productionLineDataTable.setWidth("680px");
		        var productionLineMapCols 	= null;
		        var modelTrxCols 			= null;
		        var oSearch 				= null;
		        
		        var searchLabel = new sap.ui.commons.Label({
		            text: "Search By ProductionLine Name:",
		        });
		        
		        oSearch = new sap.ui.commons.SearchField({
		            enableListSuggest	: false,
		            enableClear			: true,
		            startSuggestion		: 0,
		            search: function(oEvent) {
		                var filterValue = oEvent.getParameter("query");
		                if (filterValue != "") {
		                    loadAppUserDataFilter(filterValue + "%");
		                } else {
		                    loadAppUserData();
		                }
		            },suggest: function(oEvent) {
		                var filterValue = oEvent.getParameter("value");
		                if (filterValue != "") {
		                    loadAppUserDataFilter(filterValue + "%");
		                } else {
		                    loadAppUserData();
		                }
		            }
		        });
		        
		        var oAttributeMapData        = {};
		        oAttributeMapData.EntityName = "AttributeMap";
		        oAttributeMapData.Condition  = [{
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
			            },error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        
		       productionLineDataTable.attachRowSelect(function(event) {
			            var selectedRow = event.getParameter("rowContext");
			            console.log('selectedRow-' + selectedRow);
			            var productionLineKey = productionLineModel.getProperty("ProductionLineName", selectedRow);
			            console.log('productionLineKey-' + productionLineKey);
			            var viewModelTransactionData 			= {};
			            viewModelTransactionData.EntityName 	= "ModelTransaction";
			            viewModelTransactionData.Condition 		= [{
			                ColumnName	: "EntityKey",
			                Value		: productionLineKey
			            }];
			            viewModelTransactionData.OrderBy = [{
			                ColumnName	: "TransactionTime",
			                Desc		: true
			            }];
			            viewModelTransactionData.TimeZone = [{
			                ColumnName: "TransactionTime"
			            }];
			            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
			            
			            viewModelTransactionData.schemaName = schemaPackName;
			            viewModelTransactionData.cdsName    = cdsName;
			            
			            $.ajax({
				                type		: "POST",
				                url			:"/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
				                },error: function(response) {
				                    console.log("Request Failed==>", response);
				                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
			            });
		          });
		       
		        var viewAttributeMapData 			= {};
		        viewAttributeMapData.EntityName 	= "AttributeMap";
		        viewAttributeMapData.Condition 		= [{
		            ColumnName: "ObjectType",
		            Value: "ProductionLine"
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
			            complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			            success: function(data) {
				                productionLineMapCols = data;
				                if (productionLineMapCols.length > 6) {
				                    productionLineDataTable.setWidth(170 * (productionLineMapCols.length) + "px");
				                } else {
				                    productionLineDataTable.setWidth("680px");
				                }
				                for (var index = 0; productionLineMapCols.length > index; index++) {
				                    if (productionLineMapCols[index].UserAttribute == null || productionLineMapCols[index].UserAttribute == "") {
				                        productionLineMapCols[index].UserAttribute = productionLineMapCols[index].ApplicationAttribute;
				                        console.log('Updated User Attribute');
				                    }
				                }
				                loadAppUserData();
			            },error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        
		        function loadAppUserData() {
		                var viewData = {};
		                viewData.EntityName = "ProductionLine";
		                viewData.Condition 	= {};
		                viewData.Projection = {
		                    ProductionLineName			: true,
		                    ProductionLineDescription	: true,
		                    AttributeSetColumn: ATTR_SET_PROJECTION
		                };
		                viewData.OrderBy = [{
		                    ColumnName: "ProductionLineName",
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
			                        productionLineModel.setData({
			                            productionLineMapCols: productionLineMapCols,
			                            rows: data
			                        });
			                        console.log('cols-' + productionLineModel.getJSON());
			                        productionLineDataTable.setModel(productionLineModel);
			                        productionLineDataTable.bindAggregation("columns", "/productionLineMapCols", function(sId, oContext) {
			                            var textTF = new sap.ui.commons.TextField();
			                            sColumnId = oContext.getProperty("ApplicationAttribute");
			                            return new sap.ui.table.Column(sId, {
			                                label: "{UserAttribute}",
			                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
			                                sortProperty: sColumnId,
			                                filterProperty: sColumnId
			                            });
			                        });
			                        productionLineDataTable.bindRows("/rows");
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            }
		        
		        
		          // this function is use to load filter data into prodction_line data table.
		        function loadAppUserDataFilter(filterValue) {
		                var viewFilterData = {};
		                viewFilterData.EntityName = "ProductionLine";
		                viewFilterData.Condition = [{
		                    ColumnName : "ProductionLineName",
		                    Value      : filterValue,
		                    ConType    : "like"
		                }];
		                viewFilterData.Projection = {
		                    ProductionLineName: true,
		                    ProductionLineDescription: true,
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
			                    complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success: function(data) {
			                        productionLineModel.setData({
			                            productionLineMapCols: productionLineMapCols,
			                            rows: data
			                        });
			                        console.log('cols-' + productionLineModel.getJSON());
			                        productionLineDataTable.setModel(productionLineModel);
			                        productionLineDataTable.bindRows("/rows");
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            }
		        
		         // this is use to crate matrix layout for production_line ui.
		        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed	: true,
		            width		: 'auto'
		        });
		        
		        // this is use to create set layout for search field.
		        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed	: true,
		            width		: '480px',
		            columns		: 2,
		            widths		: ['150px', '240px']
		        });
		        oLayoutSearch.createRow(searchLabel, oSearch);
		        oLayout2.createRow(oLayoutSearch);
		        oLayout2.createRow(productionLineDataTable);
		        return oLayout2;
    }
});
