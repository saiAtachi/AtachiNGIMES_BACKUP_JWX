sap.ui.jsview("problem.base.designer.appuser.appuser_explore", {
    getControllerName: function() {
        return "problem.base.designer.appuser.appuser_explore";
    },
    createContent: function(oController) {
        var appUserModel = new sap.ui.model.json.JSONModel();
        var trxModel = new sap.ui.model.json.JSONModel();
        var appUserDataTable = new sap.ui.table.DataTable({
            // width: "50%",
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        appUserDataTable.setWidth("680px");
        var appUserCols = null;
        var modelTrxCols = null;
        var oSearch = null;
        var filterButton = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By User ID:",
        });
        // this function is use to load search attributes. 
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
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData),
            dataType: "json",
            /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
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
                window.location.replace("index.html");
                console.log("Search field: ", sessionId);
            },
        });
        // this function is use to load data into table. 
        appUserDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var userid = appUserModel.getProperty("UserId", selectedRow);
            console.log('userid-' + userid);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: userid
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
                /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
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
                    console.log("Add User Data: ", sessionId);
                    window.location.replace("index.html");
                },
            });
        });
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "ApplicationUser"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewAttributeMapData),
            dataType: "json",
            /*		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
            success: function(data) {
                appUserCols = data;
                console.log(appUserCols.length);
                if (appUserCols.length > 5) {
                    appUserDataTable.setWidth(170 * appUserCols.length + "px");
                } else {
                    appUserDataTable.setWidth("680px");
                }
                for (var index = 0; appUserCols.length > index; index++) {
                    if (appUserCols[index].UserAttribute == null || appUserCols[index].UserAttribute == "") {
                        appUserCols[index].UserAttribute = appUserCols[index].ApplicationAttribute;
                    }
                }
                // this view is use to load application user data into table.
                var viewData = {};
                viewData.EntityName = "ApplicationUser";
                viewData.Condition = {};
                viewData.Projection = {
                    UserId: true,
                    FirstName: true,
                    LastName: true,
                    EmailId: true,
                    AttributeSetColumn: ATTR_SET_PROJECTION
                };
                viewData.OrderBy = [{
                    ColumnName: "UserId",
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
                    /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                    success: function(data) {
                        appUserModel.setData({
                            appUserCols: appUserCols,
                            appUserRows: data
                        });
                        console.log("ApplicationUser===>", appUserCols, data);
                        appUserDataTable.setModel(appUserModel);
                        appUserDataTable.bindAggregation("columns", "/appUserCols", function(sId, oContext) {
                            var textTF = new sap.ui.commons.TextField();
                            var sColumnId = oContext.getProperty("ApplicationAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{UserAttribute}",
                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                sortProperty: sColumnId,
                                filterProperty: sColumnId
                            });
                        });
                        appUserDataTable.bindRows("/appUserRows");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) 
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                        console.log("Test1: ", sessionId);
                        window.location.replace("index.html");
                    },
                });
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1)
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
                console.log("Test2: ", sessionId);
                window.location.replace("index.html");
            },
        });
        // this function is use to load App user Data
        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "ApplicationUser";
            viewData.Condition = {};
            viewData.Projection = {
                UserId: true,
                FirstName: true,
                LastName: true,
                EmailId: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewData.Limit = 500;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                success: function(data) {
                    appUserModel.setData({
                        appUserCols: appUserCols,
                        appUserRows: data
                    });
                    appUserDataTable.setModel(appUserModel);
                    appUserDataTable.bindRows("/appUserRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                    console.log("Test3: ", sessionId);
                    window.location.replace("index.html");
                },
            });
        }
        // this function is use to load select userid data.
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "ApplicationUser";
            viewFilterData.Condition = [{
                ColumnName: "UserId",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                UserId: true,
                FirstName: true,
                LastName: true,
                EmailId: true,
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
                    if (data.length > 0) {
                        appUserModel.setData({
                            appUserCols: appUserCols,
                            appUserRows: data
                        });
                        appUserDataTable.setModel(appUserModel);
                        appUserDataTable.bindRows("/appUserRows");
                        ServerResponse.setText("");
                    } else ServerResponse.setText("No Data Found");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                    console.log("Test4: ", sessionId);
                    window.location.replace("index.html");
                },
            });
        }
        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: 'auto'
        });
        // this is use to set layout of search field 
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '480px',
            columns: 5,
            widths: ['100px', '240px', '100px', "10px", '240px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch, ServerResponse);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(appUserDataTable);
        return oLayout2;
    }
});