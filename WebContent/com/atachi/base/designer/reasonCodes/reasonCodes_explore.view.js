sap.ui.jsview("com.atachi.base.designer.reasonCodes.reasonCodes_explore", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.reasonCodes.reasonCodes_explore";
    		},
       createContent: function(oController) {
		        var trxModel = new sap.ui.model.json.JSONModel();
		        var reasonCodesModel 		= new sap.ui.model.json.JSONModel();
		        var reasonCodesDataTable 	= new sap.ui.table.DataTable({
		            visibleRowCount			: 5,
		            selectionMode			: sap.ui.table.SelectionMode.Single
		        });
		        
		        reasonCodesDataTable.setWidth("680px");
		        var reasonCodesMapCols 	= null;
		        var modelTrxCols 		= null;
		        var oSearch 			= null;
		        
		        var searchLabel = new sap.ui.commons.Label({
		            text: "Search By ReasonCodes Name:",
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
			                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        reasonCodesDataTable.attachRowSelect(function(event) {
		            var selectedRow = event.getParameter("rowContext");
		            console.log('selectedRow-' + selectedRow);
		            var reasonCodesKey = reasonCodesModel.getProperty("ReasonCodesName", selectedRow);
		            console.log('reasonCodesKey-' + reasonCodesKey);
		            var viewModelTransactionData = {};
		            viewModelTransactionData.EntityName = "ModelTransaction";
		            viewModelTransactionData.Condition = [{
		                ColumnName: "EntityKey",
		                Value: reasonCodesKey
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
			                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        });
		        
		        var viewAttributeMapData 		= {};
		        viewAttributeMapData.EntityName = "AttributeMap";
		        viewAttributeMapData.Condition 	= [{
		            ColumnName: "ObjectType",
		            Value: "ReasonCodes"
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
			                reasonCodesMapCols = data;
			                if (reasonCodesMapCols.length > 5) {
			                    reasonCodesDataTable.setWidth(170 * (reasonCodesMapCols.length) + "px");
			                } else {
			                    reasonCodesDataTable.setWidth("680px");
			                }
			                for (var index = 0; reasonCodesMapCols.length > index; index++) {
			                    if (reasonCodesMapCols[index].UserAttribute == null || reasonCodesMapCols[index].UserAttribute == "") {
			                        reasonCodesMapCols[index].UserAttribute = reasonCodesMapCols[index].ApplicationAttribute;
			                        console.log('Updated User Attribute');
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
		            var viewData 		= {};
		            viewData.EntityName = "ReasonCodes";
		            viewData.Condition 	= {};
		            viewData.Projection = {
		                ReasonCodesName		 	: true,
		                ReasonCodesDescription	: true,
		                Category				: true,
		                Operations: {
		                    OperationName: true
		                },
		                AttributeSetColumn: ATTR_SET_PROJECTION
		            };
		            viewData.OrderBy = [{
		                ColumnName: "ReasonCodesName",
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
			                    reasonCodesModel.setData({
			                        reasonCodesMapCols: reasonCodesMapCols,
			                        rows: data
			                    });
			                    console.log('cols-' + reasonCodesModel.getJSON());
			                    reasonCodesDataTable.setModel(reasonCodesModel);
			                    reasonCodesDataTable.bindAggregation("columns", "/reasonCodesMapCols", function(sId, oContext) {
			                        var textTF = new sap.ui.commons.TextField();
			                        sColumnId  = oContext.getProperty("ApplicationAttribute");
			                        return new sap.ui.table.Column(sId, {
			                            label: "{UserAttribute}",
			                            template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
			                            sortProperty: sColumnId,
			                            filterProperty: sColumnId
			                        });
			                    });
			                    reasonCodesDataTable.bindRows("/rows");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function loadAppUserDataFilter(filterValue) {
		            var viewFilterData 			= {};
		            viewFilterData.EntityName 	= "ReasonCodes";
		            viewFilterData.Condition 	= [{
		                ColumnName: "ReasonCodesName",
		                Value: filterValue,
		                ConType: "like"
		            }];
		            viewFilterData.Projection = {
		                ReasonCodesName			: true,
		                ReasonCodesDescription	: true,
		                Category				: true,
		                Operations: {
		                    OperationName: true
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
			                    reasonCodesModel.setData({
			                        reasonCodesMapCols: reasonCodesMapCols,
			                        rows: data
			                    });
			                    console.log('cols-' + reasonCodesModel.getJSON());
			                    reasonCodesDataTable.setModel(reasonCodesModel);
			                    reasonCodesDataTable.bindRows("/rows");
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
		        
		        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed		: true,
		            width			: '480px',
		            columns			: 2,
		            widths			: ['150px', '240px']
		        });
		        
		        oLayoutSearch.createRow(searchLabel, oSearch);
		        oLayout2.createRow(oLayoutSearch);
		        oLayout2.createRow(reasonCodesDataTable);
		        return oLayout2;
    }
});