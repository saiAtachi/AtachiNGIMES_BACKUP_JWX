sap.ui.jsview("com.atachi.base.designer.specification.specification_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.specification.specification_explore";
    },
    // this function is use to create Specification Components.
    createContent: function(oController) {
		        var trxModel 			   = new sap.ui.model.json.JSONModel();
		        var specificationModel 	   = new sap.ui.model.json.JSONModel();
		        var specificationDataTable = new sap.ui.table.DataTable({
		            visibleRowCount: 5,
		            selectionMode: sap.ui.table.SelectionMode.Single
		        });
		        
		        specificationDataTable.setWidth("680px");
		        var specificationMapCols = null;
		        var modelTrxCols 		= null;
		        var oSearch 			= null;
		        
		        var searchLabel = new sap.ui.commons.Label({
		            text: "Search By Specification Name:",
		        });
		        ServerResponse = new sap.ui.commons.TextView({
		            design: sap.ui.commons.TextViewDesign.H5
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
		        
		        // this view is use to column Name into table.
		        var oAttributeMapData 		 = {};
		        oAttributeMapData.EntityName = "AttributeMap";
		        oAttributeMapData.Condition 	= [{
		            ColumnName	: "ObjectType",
		            Value		: "ModelTransaction"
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
			            },
			            error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) 
			                	ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        specificationDataTable.attachRowSelect(function(event) {
			            var selectedRow = event.getParameter("rowContext");
			            console.log('selectedRow-' + selectedRow);
			            var specificationKey = specificationModel.getProperty("SpecificationName", selectedRow);
			            console.log('reasonCodesKey-' + specificationKey);
			            var viewModelTransactionData = {};
			            viewModelTransactionData.EntityName = "ModelTransaction";
			            viewModelTransactionData.Condition = [{
			                ColumnName: "EntityKey",
			                Value: specificationKey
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
		        
		        // this view is use to load Column Name into table.
		        var viewAttributeMapData 		= {};
		        viewAttributeMapData.EntityName = "AttributeMap";
		        viewAttributeMapData.Condition 	= [{
		            ColumnName: "ObjectType",
		            Value: "Specification"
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
			            complete	: function(data) {
			                sap.ui.core.BusyIndicator.hide();
			            },success: function(data) {
			                specificationMapCols = data;
			                if (specificationMapCols.length > 5) {
			                    specificationDataTable.setWidth(170 * (specificationMapCols.length) + "px");
			                } else {
			                    specificationDataTable.setWidth("680px");
			                }
			                for (var index = 0; specificationMapCols.length > index; index++) {
			                    if (specificationMapCols[index].UserAttribute == null || specificationMapCols[index].UserAttribute == "") {
			                        specificationMapCols[index].UserAttribute = specificationMapCols[index].ApplicationAttribute;
			                        console.log('Updated User Attribute');
			                    }
			                }
			                loadAppUserData();
			            },
			            error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) 
			                	ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        // this function is use to load data into Specification data table.
		        function loadAppUserData() {
		            var viewData 		= {};
		            viewData.EntityName = "Specification";
		            viewData.Condition 	= {};
		            viewData.Projection = {
		                SpecificationName: true,
		                WorkFlowName: {
		                    WorkflowName: true
		                },
		                BomName: {
		                    BomName: true
		                },
		                ProductionLineObject: {
		                    ProductionLineName: true
		                }
		            };
		            viewData.OrderBy = [{
		                ColumnName: "SpecificationName",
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
			                    specificationModel.setData({
			                        specificationMapCols: specificationMapCols,
			                        rows: data
			                    });
			                    console.log('cols-' + specificationModel.getJSON());
			                    specificationDataTable.setModel(specificationModel);
			                    specificationDataTable.bindAggregation("columns", "/specificationMapCols", function(sId, oContext) {
			                        var textTF = new sap.ui.commons.TextField();
			                        sColumnId = oContext.getProperty("ApplicationAttribute");
			                        return new sap.ui.table.Column(sId, {
			                            label: "{UserAttribute}",
			                            template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
			                            sortProperty: sColumnId,
			                            filterProperty: sColumnId
			                        });
			                    });
			                    specificationDataTable.bindRows("/rows");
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
		            viewFilterData.EntityName 	= "Specification";
		            viewFilterData.Condition 	= [{
		                ColumnName: "SpecificationName",
		                Value: filterValue,
		                ConType: "like"
		            }];
		            viewFilterData.Projection = {
		                SpecificationName: true,
		                WorkFlowName: {
		                    WorkflowName: true
		                },
		                BomName: {
		                    BomName: true
		                },
		                ProductionLineObject: {
		                    ProductionLineName: true
		                },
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
			                    specificationModel.setData({
			                        specificationMapCols: specificationMapCols,
			                        rows: data
			                    });
			                    console.log('cols-' + specificationModel.getJSON());
			                    specificationDataTable.setModel(specificationModel);
			                    specificationDataTable.bindRows("/rows");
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
		            layoutFixed	: true,
		            width		: 'auto'
		        });
		        
		        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed	: true,
		            width		: '480px',
		            columns		: 2,
		            widths		: ['150px', '240px']
		        });
		        
		        oLayoutSearch.createRow(searchLabel, oSearch);
		        oLayout2.createRow(oLayoutSearch);
		        oLayout2.createRow(specificationDataTable);
		        return oLayout2;
    }
});