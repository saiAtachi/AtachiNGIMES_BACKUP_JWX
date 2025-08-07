sap.ui.jsview("com.atachi.base.designer.rule.rule_explore", {
    			getControllerName: function() {
    				return "com.atachi.base.designer.rule.rule_explore";
    			},
       createContent: function(oController) {
		        var trxModel 		= new sap.ui.model.json.JSONModel();
		        var ruleModel 		= new sap.ui.model.json.JSONModel();
		        var ruleDataTable 	= new sap.ui.table.DataTable({
		            visibleRowCount: 5,
		            selectionMode: sap.ui.table.SelectionMode.Single
		        });
		        
		        ruleDataTable.setWidth("680px");
		        var ruleMapCols 	= null;
		        var modelTrxCols 	= null;
		        var oSearch 		= null;
		        
		        var searchLabel = new sap.ui.commons.Label({
		            text: "Search By Rule Name:",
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
		        
		        var oAttributeMapData 		 = {};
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
			            beforeSend	: function(data) { sap.ui.core.BusyIndicator.show(0);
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
			                if (response.responseText.indexOf('<html>') == -1)
			                	ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        ruleDataTable.attachRowSelect(function(event) {
		            var selectedRow  = event.getParameter("rowContext");
		            var ruleKeyParam = ruleModel.getProperty("RuleName", selectedRow);
		            var viewModelTransactionData        = {};
		            viewModelTransactionData.EntityName = "ModelTransaction";
		            viewModelTransactionData.Condition  = [{
		                ColumnName: "EntityKey",
		                Value: ruleKeyParam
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
		        
		        var viewAttributeMapData        = {};
		        viewAttributeMapData.EntityName = "AttributeMap";
		        viewAttributeMapData.Condition  = [{
		            ColumnName: "ObjectType",
		            Value: "Rule"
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
			                ruleMapCols = data;
			                console.log(ruleMapCols.length);
			                if (ruleMapCols.length > 5) {
			                    ruleDataTable.setWidth(170 * ruleMapCols.length + "px");
			                } else {
			                    ruleDataTable.setWidth("680px");
			                }
			                for (var index = 0; ruleMapCols.length > index; index++) {
			                    if (ruleMapCols[index].UserAttribute == null || ruleMapCols[index].UserAttribute == "") {
			                        ruleMapCols[index].UserAttribute = ruleMapCols[index].ApplicationAttribute;
			                    }
			                }
			                var viewData = {};
			                viewData.EntityName = "Rule";
			                viewData.Condition = {};
			                viewData.Projection = {
			                    RuleName: true,
			                    RuleDescription: true,
			                    RuleType: true,
			                    Source: true,
			                    Category: true,
			                    Value: true,
			                    AttributeSetColumn: ATTR_SET_PROJECTION
			                };
			                viewData.OrderBy = [{
			                    ColumnName: "RuleName",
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
				                        ruleModel.setData({
				                            ruleMapCols: ruleMapCols,
				                            ruleRows: data
				                        });
				                        console.log("ApplicationUser===>", ruleMapCols, data);
				                        ruleDataTable.setModel(ruleModel);
				                        ruleDataTable.bindAggregation("columns", "/ruleMapCols", function(sId, oContext) {
				                            var textTF = new sap.ui.commons.TextField();
				                            var sColumnId = oContext.getProperty("ApplicationAttribute");
				                            return new sap.ui.table.Column(sId, {
				                                label: "{UserAttribute}",
				                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
				                                sortProperty: sColumnId,
				                                filterProperty: sColumnId
				                            });
				                        });
				                        ruleDataTable.bindRows("/ruleRows");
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
		            var viewData 		= {};
		            viewData.EntityName = "Rule";
		            viewData.Condition 	= {};
		            viewData.Projection = {
		                RuleName		: true,
		                RuleDescription	: true,
		                RuleType		: true,
		                Source			: true,
		                Category		: true,
		                Value			: true,
		                AttributeSetColumn: ATTR_SET_PROJECTION
		            };
		            viewData.OrderBy = [{
		                ColumnName: "RuleName",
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
			                    ruleModel.setData({
			                        ruleMapCols: ruleMapCols,
			                        ruleRows: data
			                    });
			                    ruleDataTable.setModel(ruleModel);
			                    ruleDataTable.bindRows("/ruleRows");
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
		            viewFilterData.EntityName 	= "Rule";
		            viewFilterData.Condition 	= [{
		                ColumnName: "RuleName",
		                Value: filterValue,
		                ConType: "like"
		            }];
		            viewFilterData.Projection = {
		                RuleName		: true,
		                RuleDescription	: true,
		                RuleType		: true,
		                Source			: true,
		                Category		: true,
		                Value			: true,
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
			                    ruleModel.setData({
			                        ruleMapCols: ruleMapCols,
			                        ruleRows: data
			                    });
			                    ruleDataTable.setModel(ruleModel);
			                    ruleDataTable.bindRows("/ruleRows");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1)
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        ServerResponse = new sap.ui.commons.TextView({
		            design: sap.ui.commons.TextViewDesign.H5
		        });
		        
		        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed	: true,
		            width		: 'auto'
		        });
		        
		        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed	: true,
		            width		: '480px',
		            columns		: 2,
		            widths		: ['120px', '240px']
		        });
		        
		        oLayoutSearch.createRow(searchLabel, oSearch);
		        oLayout2.createRow(oLayoutSearch);
		        oLayout2.createRow(ruleDataTable);
		        return oLayout2;
    }
});