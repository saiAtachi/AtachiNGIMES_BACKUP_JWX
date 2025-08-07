sap.ui.jsview("com.atachi.base.designer.workflow.workflow_explore", {
			getControllerName: function() {
				return "com.atachi.base.designer.workflow.workflow_explore";
			},
    createContent: function(oController) {
	        var trxModel = new sap.ui.model.json.JSONModel();
	        var workflowModel = new sap.ui.model.json.JSONModel();
	        var workflowDataTable = new sap.ui.table.DataTable({
	            visibleRowCount: 5,
	            selectionMode: sap.ui.table.SelectionMode.Single
	        });
	        
	        workflowDataTable.setWidth("680px");
	        var workflowMapCols = null;
	        var modelTrxCols 	= null;
	        var oSearch 		= null;
	        
	        var searchLabel = new sap.ui.commons.Label({
	            text: "Search By Work Flow Name:",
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
	        
	        workflowDataTable.attachRowSelect(function(event) {
	            var selectedRow = event.getParameter("rowContext");
	            console.log('selectedRow-' + selectedRow);
	            var workflowKey = workflowModel.getProperty("WorkflowName", selectedRow);
	            console.log('workflowKey-' + workflowKey);
	            var viewModelTransactionData = {};
	            viewModelTransactionData.EntityName = "ModelTransaction";
	            viewModelTransactionData.Condition = [{
	                ColumnName: "EntityKey",
	                Value: workflowKey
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
	        
	        var viewAttributeMapData 		= {};
	        viewAttributeMapData.EntityName = "AttributeMap";
	        viewAttributeMapData.Condition 	= [{
	            ColumnName: "ObjectType",
	            Value: "Workflow"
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
		            success: function(data) {
		                workflowMapCols = data;
		                if (workflowMapCols.length > 5) {
		                    workflowDataTable.setWidth(170 * (workflowMapCols.length) + "px");
		                } else {
		                    workflowDataTable.setWidth("680px");
		                }
		                for (var index = 0; workflowMapCols.length > index; index++) {
		                    if (workflowMapCols[index].UserAttribute == null || workflowMapCols[index].UserAttribute == "") {
		                        workflowMapCols[index].UserAttribute = workflowMapCols[index].ApplicationAttribute;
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
	        
	        function loadAppUserData() {
	            var viewData = {};
	            viewData.EntityName = "Workflow";
	            viewData.Condition = {};
	            viewData.Projection = {
	                WorkflowName: true,
	                WorkflowDescription: true,
	                AttributeSetColumn: ATTR_SET_PROJECTION
	            };
	            viewData.OrderBy = [{
	                ColumnName: "WorkflowName",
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
		                    workflowModel.setData({
		                        workflowMapCols: workflowMapCols,
		                        rows: data
		                    });
		                    console.log('cols-' + workflowModel.getJSON());
		                    workflowDataTable.setModel(workflowModel);
		                    workflowDataTable.bindAggregation("columns", "/workflowMapCols", function(sId, oContext) {
		                        var textTF = new sap.ui.commons.TextField();
		                        sColumnId = oContext.getProperty("ApplicationAttribute");
		                        return new sap.ui.table.Column(sId, {
		                            label: "{UserAttribute}",
		                            template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
		                            sortProperty: sColumnId,
		                            filterProperty: sColumnId
		                        });
		                    });
		                    workflowDataTable.bindRows("/rows");
		                },
		                error: function(response) {
		                    console.log("Request Failed==>", response);
		                    if (response.responseText.indexOf('<html>') == -1)
		                    	ServerResponse.setText(JSON.stringify(response.responseText));
		                    else ServerResponse.setText("Invalid Service Name");
		                },
	            });
	        }
	        
	        // this function is use to attach filter data into work flow table.
	        function loadAppUserDataFilter(filterValue) {
	            var viewFilterData = {};
	            viewFilterData.EntityName = "Workflow";
	            viewFilterData.Condition = [{
	                ColumnName: "WorkflowName",
	                Value: filterValue,
	                ConType: "like"
	            }];
	            viewFilterData.Projection = {
	                WorkflowName: true,
	                WorkflowDescription: true,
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
		                    workflowModel.setData({
		                        workflowMapCols: workflowMapCols,
		                        rows: data
		                    });
		                    console.log('cols-' + workflowModel.getJSON());
		                    workflowDataTable.setModel(workflowModel);
		                    workflowDataTable.bindRows("/rows");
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
	            widths: ['120px', '240px']
	        });
	        oLayoutSearch.createRow(searchLabel, oSearch);
	        oLayout2.createRow(oLayoutSearch);
	        oLayout2.createRow(workflowDataTable);
	        return oLayout2;
    }
});