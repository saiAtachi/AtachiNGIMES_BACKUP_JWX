sap.ui.jsview("problem.base.designer.customer.customer_explore", {
    getControllerName: function() {
        return "problem.base.designer.customer.customer_explore";
    },
    createContent: function(oController) {
        var trxModel = new sap.ui.model.json.JSONModel();
        var customerModel = new sap.ui.model.json.JSONModel();
        var customerDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        customerDataTable.setWidth("680px");
        var customerMapCols = null;
        var modelTrxCols = null;
        var oSearch = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By Customer Name:",
        });
        // this function is use to search customer.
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
        // this view is use to load model transaction column name of customer.
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "AttributeMap";
        oAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "ModelTransaction"
        }];
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData),
            dataType: "json",
            beforeSend: function(data) {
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
        /*$.get(capaService + "/AttributeMapView(objectTypeParam='ModelTransaction')", function(data) {
        	modelTrxCols=data;
        	
        	for(var index=0;modelTrxCols.d.results.length>index;index++)
        	{
        		if(modelTrxCols.d.results[index].UserAttribute == null || modelTrxCols.d.results[index].UserAttribute == "")
        		{
        			modelTrxCols.d.results[index].UserAttribute=modelTrxCols.d.results[index].ApplicationAttribute;
        			
        		}
        	}
        	console.log(modelTrxCols.d.results.length);
        	trxData={};
        	trxModel.setData({trxRows:trxData,trxCols:modelTrxCols});
        	
        	trxTable.setModel(trxModel);
        	trxTable.bindAggregation("columns", "/trxCols/d/results",
        			function(sId, oContext) {
        				var textTF = new sap.ui.commons.TextField();
        				
        				textTF.setEditable(oContext.getProperty("ColumnEditType"));
        				
        				return new sap.ui.table.Column(sId, {
        					label : "{UserAttribute}",
        					template : textTF.bindValue(oContext
        							.getProperty("ApplicationAttribute")),
        					

        				});
        			});
        	trxTable.bindRows("/trxRows/d/results");
        }, "json");*/
        // this function is use to attach data into customer table.
        customerDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            //	var customerKeyParam = customerModel.getProperty("CustomerName", selectedRow);
            var customerKeyParam = customerModel.getProperty("CustomerName", selectedRow) + "__" + customerModel.getProperty("AddressType", selectedRow);
            console.log('customerKeyParam-' + customerKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: customerKeyParam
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
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewModelTransactionData),
                dataType: "json",
                beforeSend: function(data) {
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
        /*customerDataTable.attachRowSelect(function(event) {
        	var selectedRow = event.getParameter("rowContext");
        	console.log('selectedRow-'+selectedRow);
        	var customerKeyParam = customerModel.getProperty("CustomerName", selectedRow);
        	console.log('customerKeyParam-'+customerKeyParam);
        	
        	
        	
        	$.get(capaService + "/ModelTransactionView(entityKeyParam='" + customerKeyParam
        			+ "')", function(trxData) {
        		
        		trxModel.setData({trxRows:trxData,trxCols:modelTrxCols});
        		console.log('trxModel-'+trxModel.getJSON());
        		trxTable.setModel(trxModel);
        		trxTable.bindRows("/trxRows/d/results");
        		
        	}, "json");
		

        	

        });
        */
        // this view is use to load column name of customer.    
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "Customer"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewAttributeMapData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                customerMapCols = data;
                console.log(customerMapCols.length);
                if (customerMapCols.length > 5) {
                    customerDataTable.setWidth(170 * customerMapCols.length + "px");
                } else {
                    customerDataTable.setWidth("680px");
                }
                for (var index = 0; customerMapCols.length > index; index++) {
                    if (customerMapCols[index].UserAttribute == null || customerMapCols[index].UserAttribute == "") {
                        customerMapCols[index].UserAttribute = customerMapCols[index].ApplicationAttribute;
                    }
                }
                // this view is use to load customer attributes into table.
                var viewData = {};
                viewData.EntityName = "Customer";
                viewData.Condition = {};
                viewData.Projection = {
                    CustomerName: true,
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
                    ColumnName: "CustomerName",
                    Desc: false
                }];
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
                        customerModel.setData({
                            customerMapCols: customerMapCols,
                            customerRows: data
                        });
                        console.log("ApplicationUser===>", customerMapCols, data);
                        customerDataTable.setModel(customerModel);
                        customerDataTable.bindAggregation("columns", "/customerMapCols", function(sId, oContext) {
                            var textTF = new sap.ui.commons.TextField();
                            var sColumnId = oContext.getProperty("ApplicationAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{UserAttribute}",
                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                sortProperty: sColumnId,
                                filterProperty: sColumnId
                            });
                        });
                        customerDataTable.bindRows("/customerRows");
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
        // this function is use to load  customer data.
        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "Customer";
            viewData.Condition = {};
            viewData.Projection = {
                CustomerName: true,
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
                ColumnName: "CustomerName",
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
                    customerModel.setData({
                        customerMapCols: customerMapCols,
                        customerRows: data
                    });
                    customerDataTable.setModel(customerModel);
                    customerDataTable.bindRows("/customerRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to load selected customer data
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "Customer";
            viewFilterData.Condition = [{
                ColumnName: "CustomerName",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                CustomerName: true,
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
                    customerModel.setData({
                        customerMapCols: customerMapCols,
                        customerRows: data
                    });
                    customerDataTable.setModel(customerModel);
                    customerDataTable.bindRows("/customerRows");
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
        oLayout2.createRow(customerDataTable);
        return oLayout2;
    }
});