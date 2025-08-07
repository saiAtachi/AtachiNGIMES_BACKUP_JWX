sap.ui.jsview("com.atachi.base.shopfloor.DBSchema", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.DBSchema";
    },
    createContent: function(oController) {
        var pathname = window.location.pathname.split("/");
        var TimeZoneColumnObj = [];
        var TimeZoneAssociateColumnObj = [];
        //**********************************
        /* calling get tables on load 
         * hits java service and gets tables json
         */
        getTables();
        //**********************************
        function getTables() {
            $.ajax({
                url: "https://dbschemadatab58cb6644.us1.hana.ondemand.com/SchemaData/GetSchemaData?flag=getTables&schema=" + pathname[1],
                method: 'POST',
                success: function(myTxt) {
                    console.log(myTxt);
                    var obj = JSON.parse(myTxt);
                    for (key in obj) {
                        if (obj.hasOwnProperty(key)) {
                            console.log(key + " = " + obj[key]);
                            var tables = obj[key].split(".");
                            console.log("tablename: " + tables[1]);
                            availableListBox.addItem(new sap.ui.core.ListItem({
                                text: tables[1]
                            }));
                        }
                    }
                },
                error: function(jqXHR, textStatus, errorThrown) {
                    if (jqXHR.responseText == undefined) {
                        console.log('undefined value from server');
                    } else {
                        console.log(jqXHR.responseText);
                    }
                }
            });
        }
        //******************************************
        var tableCols = { "cols": [] };
        var asstableCols = { "cols": [] };
        var tableModel = new sap.ui.model.json.JSONModel();
        var tableModel2 = new sap.ui.model.json.JSONModel();
        var asTabModel = new sap.ui.model.json.JSONModel();
        //******************************************
        var tableData = new sap.ui.table.DataTable({
            title: "Table Data",
            visibleRowCount: 7,
            width: '1070px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        var tableData2 = new sap.ui.table.DataTable({
            title: "Table Data",
            visibleRowCount: 7,
            width: '1070px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        var asstableData = new sap.ui.table.DataTable({
            title: "Associated Table Data",
            visibleRowCount: 7,
            width: '1070px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        var getData = new sap.ui.commons.Button({
            text: "Get Data 1",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '150px',
            press: function() {
                tableData.unbindColumns();
                if (availableListBox.getSelectedItem() != null) {
                    tableData.setTitle(availableListBox.getSelectedItem().getText() + " Data");
                    var getDataOf = availableListBox.getSelectedItem().getText();
                    var viewData = {};
                    viewData.EntityName = getDataOf;
                    viewData.TimeZone = TimeZoneColumnObj;
                    viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(tabdata) {
                            tableModel.setData({
                                rowvalue: tabdata,
                                tableCols: tableCols
                            });
                            tableData.setModel(tableModel);
                            if (tableCols.cols.length > 7 && tableCols.cols.length <= 15) {
                                tableData.setWidth((tableCols.cols.length * 100) + "px");
                            } else if (tableCols.cols.length > 15) {
                                tableData.setWidth((15 * 100) + "px");
                            } else {
                                tableData.setWidth((7 * 120) + "px");
                            }
                            tableData.bindAggregation("columns", "/tableCols/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                var bindwidth = oContext.getProperty("width");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    width: bindwidth,
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            tableData.bindRows("/rowvalue");
                        }
                    });
                } else {
                    alert("Please Select Table");
                }
            }
        });
        var getData2 = new sap.ui.commons.Button({
            text: "Get Data 2",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '150px',
            press: function() {
                tableData2.unbindColumns();
                if (availableListBox.getSelectedItem() != null) {
                    tableData2.setTitle(availableListBox.getSelectedItem().getText() + " Data");
                    var getDataOf = availableListBox.getSelectedItem().getText();
                    var viewData = {};
                    viewData.EntityName = getDataOf;
                    viewData.TimeZone = TimeZoneColumnObj;
                    viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(tabdata) {
                            tableModel2.setData({
                                rowvalue: tabdata,
                                tableCols: tableCols
                            });
                            tableData2.setModel(tableModel2);
                            if (tableCols.cols.length > 7 && tableCols.cols.length <= 15) {
                                tableData2.setWidth((tableCols.cols.length * 100) + "px");
                            } else if (tableCols.cols.length > 15) {
                                tableData2.setWidth((15 * 100) + "px");
                            } else {
                                tableData2.setWidth((7 * 100) + "px");
                            }
                            tableData2.bindAggregation("columns", "/tableCols/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                var bindwidth = oContext.getProperty("width");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    width: bindwidth,
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            tableData2.bindRows("/rowvalue");
                        }
                    });
                } else {
                    alert("Please Select Table");
                }
            }
        });
        var getAssociatedData = new sap.ui.commons.Button({
            text: "GetAssociatedData",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '150px',
            press: function() {
                asstableData.unbindColumns();
                if (associatedListBox.getSelectedItem() != null) {
                    var getDataOf = associatedListBox.getSelectedItem().getText();
                    TimeZoneAssociateColumnObj = [];
                    var viewData = {};
                    viewData.EntityName = getDataOf;
                    asstableData.setTitle("Associated Table: " + associatedListBox.getSelectedItem().getText() + " Data");
                    //*******************************Getting Columns of Table to bing Association DataTable***********************************
                    $.ajax({
                        url: "https://dbschemadatab58cb6644.us1.hana.ondemand.com/SchemaData/GetSchemaData?flag=getColumns&schema=" + pathname[1] + "&tablename=" + associatedListBox.getSelectedItem().getText().trim(),
                        method: 'POST',
                        async: false,
                        success: function(myTxt) {
                            console.log("dataaa-->" + myTxt);
                            var obj = JSON.parse(myTxt);
                            asstableCols["cols"] = [];
                            for (key in obj) {
                                if (obj.hasOwnProperty(key)) {
                                    console.log("uday association key--->" + key + " = " + obj[key]);
                                    var bindatt = key.replace(".", "/");
                                    var bindData = {}
                                    bindData["ColumnName"] = key;
                                    bindData["BindingAttribute"] = bindatt;
                                    asstableCols["cols"].push(bindData);
                                    // Code Added for TimeZone Conversion
                                    var TimeZoneColumnAssociate = {};
                                    if (obj[key] === "TIMESTAMP" || obj[key] === "DATE" || obj[key] === "LocalDate") {
                                        TimeZoneColumnAssociate.ColumnName = key;
                                        TimeZoneAssociateColumnObj[TimeZoneAssociateColumnObj.length] = TimeZoneColumnAssociate
                                    }
                                }
                            }
                        },
                        error: function(jqXHR, textStatus, errorThrown) {
                            if (jqXHR.responseText == undefined) {
                                console.log('undefined value from server');
                            } else {
                                console.log(jqXHR.responseText);
                            }
                        }
                    });
                    //******************************************************************
                    viewData.TimeZone = TimeZoneAssociateColumnObj;
                    viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(tabdata) {
                            console.log(tabdata);
                            asTabModel.setData({
                                rowvalue: tabdata,
                                asstableCols: asstableCols
                            });
                            asstableData.setModel(asTabModel);
                            if (asstableCols.cols.length > 7 && asstableCols.cols.length <= 15) {
                                asstableData.setWidth((asstableCols.cols.length * 100) + "px");
                            } else if (asstableCols.cols.length > 15) {
                                asstableData.setWidth((15 * 100) + "px");
                            } else {
                                asstableData.setWidth((7 * 120) + "px");
                            }
                            asstableData.bindAggregation("columns", "/asstableCols/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                var bindwidth = oContext.getProperty("width");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    width: bindwidth,
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            asstableData.bindRows("/rowvalue");
                        }
                    });
                } else {
                    alert("Please select Associated Table");
                }
            }
        });
        var addItemsButton = new sap.ui.commons.Button({
            press: addItemsToList,
            enabled: false
        });
        var emptyMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var availableItemsTV = new sap.ui.commons.TextView({
            text: "Available Tables",
            design: sap.ui.commons.TextViewDesign.H2
        });
        var selectedItemsTV = new sap.ui.commons.TextView({
            text: "Columns",
            design: sap.ui.commons.TextViewDesign.H2
        });
        var associatedItemsTV = new sap.ui.commons.TextView({
            text: "Associated Tables",
            design: sap.ui.commons.TextViewDesign.H2
        });
        var availableListBox;
        availableListBox = new sap.ui.commons.ListBox();
        var associatedListBox;
        associatedListBox = new sap.ui.commons.ListBox();
        associatedListBox.setWidth("205px");
        associatedListBox.setHeight("205px");
        associatedListBox.scrollToIndex(1);
        associatedListBox.setAllowMultiSelect(false);
        var selectedListBox;
        selectedListBox = new sap.ui.commons.ListBox();
        availableListBox.setWidth("205px");
        availableListBox.setHeight("205px");
        availableListBox.scrollToIndex(1);
        availableListBox.setAllowMultiSelect(false);
        selectedListBox.setWidth("205px");
        selectedListBox.setHeight("205px");
        selectedListBox.scrollToIndex(1);
        selectedListBox.setAllowMultiSelect(false);
        availableListBox.removeAllItems();
        selectedListBox.removeAllItems();
        availableListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        availableListBoxMLC.setRowSpan(4);
        availableListBoxMLC.addContent(availableListBox);
        // creating layout for selected list box.
        selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(4);
        selectedListBoxMLC.addContent(selectedListBox);
        associateListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        associateListBoxMLC.setRowSpan(4);
        associateListBoxMLC.addContent(associatedListBox);
        var addItemsButton = new sap.ui.commons.Button({
            press: addItemsToList,
            enabled: false
        });
        addItemsButton.addStyleClass("tallButton");
        var addAllItemsButton = new sap.ui.commons.Button({
            press: addItemsToListAll,
            enabled: false
        });

        function addItemsToList() {
            processItems(availableListBox.getSelectedItems());
        }

        function addItemsToListAll() {
            processItems(availableListBox.getItems());
        }

        function processItems(items) {
            alert("will process");
        }
        addAllItemsButton.addStyleClass("tallButton");
        var removeItemButton = new sap.ui.commons.Button({
            press: removeItemsToList,
            enabled: false
        });
        removeItemButton.addStyleClass("tallButton");
        var removeAllItemButton = new sap.ui.commons.Button({
            press: removeItemsToListAll,
            enabled: false
        });
        removeAllItemButton.addStyleClass("tallButton");
        function removeItemsToListAll() {
            processRemoveItems(selectedListBox.getItems());
        }

        function removeItemsToList() {
            processRemoveItems(selectedListBox.getSelectedItems());
        }
        // this function is use to remove selected entity values.
        function processRemoveItems(items) {
            alert("will process removal");
        }
        availableListBox.attachSelect(function() {
            selectedListBox.removeAllItems();
            associatedListBox.removeAllItems();
            asstableData.destroyNoData();
            asstableData.destroyColumns();
            asstableData.clearSelection();
            asstableData.setTitle("Associated Table: ");
            asstableData.setWidth('1070px');
            $.ajax({
                url: "https://dbschemadatab58cb6644.us1.hana.ondemand.com/SchemaData/GetSchemaData?flag=getColumns&schema=" + pathname[1] + "&tablename=" + availableListBox.getSelectedItem().getText().trim(),
                method: 'POST',
                success: function(myTxt) {
                    console.log("dataaa-->" + myTxt);
                    var obj = JSON.parse(myTxt);
                    tableCols["cols"] = [];
                    TimeZoneColumnObj = [];
                    for (key in obj) {
                        if (obj.hasOwnProperty(key)) {
                            console.log("uday key--->" + key + " = " + obj[key]);
                            var bindatt = key.replace(".", "/");
                            selectedListBox.addItem(new sap.ui.core.ListItem({
                                text: key
                            }));
                            var bindData = {}
                            bindData["ColumnName"] = key;
                            bindData["BindingAttribute"] = bindatt;
                            tableCols["cols"].push(bindData);
                            // Code Added for TimeZone Conversion
                            var TimeZoneColumn = {};
                            if (obj[key] === "TIMESTAMP" || obj[key] === "DATE" || obj[key] === "LocalDate") {
                                TimeZoneColumn.ColumnName = key;
                                TimeZoneColumnObj[TimeZoneColumnObj.length] = TimeZoneColumn
                            }
                        }
                    }
                },
                error: function(jqXHR, textStatus, errorThrown) {
                    if (jqXHR.responseText == undefined) {
                        console.log('undefined value from server');
                    } else {
                        console.log(jqXHR.responseText);
                    }
                }
            });
        });
        var getAssociatedTabs = new sap.ui.commons.Button({
            text: "GetAssociatedTables",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '150px',
            press: function() {
                associatedListBox.removeAllItems();
                if (selectedListBox.getSelectedItem() != null) {
                    var tabConcat = selectedListBox.getSelectedItem().getText().trim().split(".");
                    tabConcat = availableListBox.getSelectedItem().getText().trim() + "." + tabConcat[0];
                    $.ajax({ 
                        url: "https://dbschemadatab58cb6644.us1.hana.ondemand.com/SchemaData/GetSchemaData?flag=getAsTable&schema=" + pathname[1] + "&tablename=" + tabConcat,
                        method: 'POST',
                        success: function(myTxt) {
                            console.log("dataaa-->" + myTxt);
                            try {
                                var obj = JSON.parse(myTxt);
                            } catch (e) {
                                alert("No tables associated to this column");
                                return false;
                            }
                            for (key in obj) {
                                if (obj.hasOwnProperty(key)) {
                                    console.log("uday key--->" + key + " = " + obj[key]);
                                    var tab = obj[key].split(".");
                                    associatedListBox.addItem(new sap.ui.core.ListItem({
                                        text: tab[1]
                                    }));
                                }
                            }
                        },
                        error: function(jqXHR, textStatus, errorThrown) {
                            if (jqXHR.responseText == undefined) {
                                console.log('undefined value from server');
                            } else {
                                console.log(jqXHR.responseText);
                            }
                        }
                    });
                } else {
                    alert("Please select column");
                }
            }
        });
        var listBoxLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1500px',
            columns: 7,
            widths: ['215px', '65px', '215px', '170px', '215px', '215px']
        });
        var oTextView = new sap.ui.commons.TextView({
            width: '100px',
        });
        listBoxLayout.createRow(availableItemsTV, addItemsButton, selectedItemsTV, associatedItemsTV, associatedItemsTV);
        listBoxLayout.createRow(availableListBoxMLC, addItemsButton, selectedListBoxMLC, getData, associateListBoxMLC);
        listBoxLayout.createRow(addAllItemsButton, getData2);
        listBoxLayout.createRow(removeItemButton, getAssociatedTabs);
        listBoxLayout.createRow(removeAllItemButton, getAssociatedData);
        var tdMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var td2MLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var asstdMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        tdMLC.setColSpan(10);
        tdMLC.addContent(tableData);
        td2MLC.setColSpan(10);
        td2MLC.addContent(tableData2);
        asstdMLC.setColSpan(10);
        asstdMLC.addContent(asstableData);
        listBoxLayout.createRow(oTextView);
        listBoxLayout.createRow(oTextView);
        listBoxLayout.createRow(tdMLC);
        listBoxLayout.createRow(oTextView);
        listBoxLayout.createRow(td2MLC);
        listBoxLayout.createRow(oTextView);
        listBoxLayout.createRow(asstdMLC);
        addItemsButton.setVisible(false);
        addAllItemsButton.setVisible(false);
        removeItemButton.setVisible(false);
        removeAllItemButton.setVisible(false);
        return listBoxLayout;
    }
});