var bom_panel_view = null;
var bom_panel_replace = null;
var partValue = null;
var bomItemValue = null;
var bomItemStatus = null;
var selectBomEditorKey = null;
var bomconsumptionPlanTable = null;
sap.ui.jsview("com.atachi.base.shopfloor.billOfMaterial", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.billOfMaterial";
    },
    createContent: function(oController) {
        // creating layout for unit history.
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['160px', '160px', '160px', '160px', '160px', '130px', '130px', '10px']
        });
        var sequenceId = null;
        var bomItemNumber = null;
        var partLabel = new sap.ui.commons.Label({
            text: "Select Bom :",
            labelFor: "partsDropbox"
        });
        var partDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        partDropBox.setPlaceholder("Select Bom");
        var createBomItem = new sap.ui.commons.Button({
            text: "Create BomItems",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createBomItems,
            enabled: false
        });
        var saveAsBomItem = new sap.ui.commons.Button({
            text: "SaveAs",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createSave,
            enabled: false
        });
        var addItem = new sap.ui.commons.Button({
            text: "Add",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addDetail,
            enabled: false
        });
        var removeItem = new sap.ui.commons.Button({
            text: "Remove",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: removeDetail,
            enabled: false
        });
        var replaceItem = new sap.ui.commons.Button({
            text: "Replace",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: replaceDetail,
            enabled: false
        });

        function inputChecks() {
            replaceItem.setEnabled(true);
            removeItem.setEnabled(true);
            addItem.setEnabled(true);
            saveAsBomItem.setEnabled(true);
            createBomItem.setEnabled(true);
        }

        function inputNotChecks() {
            replaceItem.setEnabled(false);
            removeItem.setEnabled(false);
            addItem.setEnabled(false);
            saveAsBomItem.setEnabled(false);
            createBomItem.setEnabled(false);
        }
        var bomViewMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var bomViewReplaceMLC = new sap.ui.commons.layout.MatrixLayoutCell();

        function addDetail() {
            setAddComponents()
            bomAddAsDialog.open();
        }
        var addbuttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function(oControlEvent) {
                oControlEvent.getSource().getParent().close();
                refreshBomItems();
            }
        });
        initializeAdd();

        function initializeAdd() {
            bomAddAsDialog = new sap.ui.commons.Dialog();
            bomAddAsDialog.setKeepInWindow(true);
            bomAddAsDialog.setTitle("Save As");
            bomAddAsDialog.setWidth("500px");
            bomAddAsDialog.setHeight("500px");
            bomAddAsDialog.setShowCloseButton(false);
            bomAddAsDialog.addButton(addbuttonClose);
        }
        bomaddAsLayout = new sap.ui.commons.layout.MatrixLayout();
        objectKeyGlobal = "BomItem";
        bom_panel_view = createPanelAndView("Add Bom Item", "com.atachi.base.designer.bomitem.bomitem_modification");
        bomViewMLC.removeAllContent();
        bomViewMLC.setColSpan(3);
        bomViewMLC.addContent(bom_panel_view);

        function setAddComponents() {
            bomAddAsDialog.setModal(true);
            bomAddAsDialog.removeAllContent();
            bomaddAsLayout.removeAllRows();
            bomaddAsLayout.createRow(bomViewMLC);
            bomAddAsDialog.addContent(bomaddAsLayout);
        }

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
            refreshBomItems();
        }

        function removeDetail() {
            var bomsplit = partDropBox.getValue().split("__");
            var bomData = {};
            if (bomItemNumber != null) {
                var createJSONData = {};
                bomData.BomName = bomsplit[0];
                bomData.BomRevision = bomsplit[1];
                bomData.BomItem = bomItemNumber;
                bomData.SessionUser = sessionUserId;
                bomData.Cmd = 'Remove';
                createJSONData.JSONEntityData = bomData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateBomItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        refreshPendingItem();
                        serverResponse.setText("BomItem Remove Request Send Successfully");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Invalid Service Name");
                    },
                });
            } else sap.ui.commons.MessageBox.alert("Please Select The Row As You Want Remove.");
        }
        //*****************************Comment For BomItem Replace **************************//
        var bomcommentsDialog = new sap.ui.commons.Dialog({ modal: true });
        bomcommentsDialog.setKeepInWindow(true);
        bomcommentsDialog.setWidth("550px");
        bomcommentsDialog.setHeight("500px");
        bomcommentsDialog.setTitle("Replace Item");
        bomcommentsDialog.setAutoClose(false);
        bomcommentsDialog.setShowCloseButton(false);
        var replacebuttonClose = new sap.ui.commons.Button({
            text: "Close Item",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                refreshPendingItem();
                bomcommentsDialog.close();
            }
        });
        bomcommentsDialog.addButton(replacebuttonClose);
        bomcommentsDialog.setDefaultButton(replacebuttonClose);
        var bomcommentsLayout = new sap.ui.commons.layout.MatrixLayout();
        function replaceDetail() {
            if (bomItemNumber != null) {
                partValue = partDropBox.getValue();
                bomItemValue = bomItemNumber;
                objectKeyGlobal = bomItemNumber;
                bom_panel_replace = createPanelAndView("Replace Bom Item", "com.atachi.base.shopfloor.bomitem.bomitem_modification");
                bomViewReplaceMLC.removeAllContent();
                bomViewReplaceMLC.setColSpan(2);
                bomViewReplaceMLC.addContent(bom_panel_replace);
                bomcommentsDialog.removeAllContent();
                bomcommentsLayout.removeAllRows();
                bomcommentsLayout.createRow(bomViewReplaceMLC);
                bomcommentsDialog.addContent(bomcommentsLayout);
                bomcommentsDialog.open();
            } else sap.ui.commons.MessageBox.alert("Please Select The Row As You Want Replace.");
        }
        //*****************************Comment Ends Here**************************//
        function submitForApproval() {
            var bomData = {};
            if (selectBomEditorKey != null) {
                var createJSONData = {};
                bomData.BomEditorKey = selectBomEditorKey;
                bomData.SessionUser = sessionUserId;
                bomData.Cmd = bomItemStatus;
                createJSONData.JSONEntityData = bomData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateBomItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        refreshBomItems();
                        refreshPendingItem();
                        serverResponse.setText("BomItem Modified Successfully");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Invalid Service Name");
                    },
                });
            }
        }
        var submitForApp = new sap.ui.commons.Button({
            text: "CHANGE_PERFORMED AND SUBMITTED_FOR_APPROVAL",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: submitForApproval,
            enabled: false
        });
        var partData = null;
        partDropBox.attachChange(function() {
            if (partDropBox.getValue() == "Select") {
                saveAsBomItem.setEnabled(false);
                createBomItem.setEnabled(false);
                addItem.setEnabled(false);
                removeItem.setEnabled(false);
                replaceItem.setEnabled(false);
                bomconsumptionPlanTable.unbindRows();
                bomwoahPlanTable.unbindRows();
            }
            LoadDrop();
        });

        function LoadDrop() {
            if (partDropBox.getValue() == "Select") {} else {
                console.log('partDropBox.getValue()', partDropBox.getValue());
                var tempPrefix = partDropBox.getValue().toUpperCase();
                prefix = tempPrefix.slice(0, 2);
                var bomData = {};
                bomData.EntityName = "ConfigurationValues";
                bomData.Condition = [{
                    ColumnName: "EntityName",
                    Value: partDropBox.getValue(),
                }, {
                    ColumnName: "ConfigurationName",
                    Value: CONFIGURATION_NAME,
                }];
                bomData.Projection = {
                    AttributeValues: true,
                };
                bomData.schemaName = schemaPackName;
                bomData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(bomData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        if (data.length > 0) {
                            var tempValue = data[0].AttributeValues;
                            console.log("tempValue" + tempValue);
                            var tempArray = tempValue.split(";");
                            if (tempArray[0] != null && tempArray[0] != "") {
                                bomValue = tempArray[0];
                                refreshBomItems();
                                refreshPendingItem();
                            } else {
                                mbox("ERROR", "Bom Not Available", "Bom was not available for the selected Part and Please configure it in Configuration Tab(PartNode).");
                            }
                        } else {
                            refreshBomItems();
                            refreshPendingItem();
                            mbox("ERROR", "Part Not Available in Configuration", "Part was not configured in Configuration Tab(Part).");
                        }
                    }
                });
                for (var i = 0; i < partData.length; i++) {
                    if (partDropBox.getValue() == (partData[i].PartName + "__" + partData[i].PartRevision)) {
                        spObject = partData[i].SpecificationName;
                        if (spObject != undefined && spObject != null) {
                            if (spObject.SpecificationName != undefined && spObject.SpecificationName != null) {
                                spflag = true;
                                spNameTF.setValue(spObject.SpecificationName);
                            } else {
                                mbox("ERROR", "SpecificationName Not Available", "SpecificationName was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                            if (spObject.WorkFlowName != undefined && spObject.WorkFlowName.WorkflowName != undefined) {
                                workflowflag = true;
                                workflowNameTF.setValue(spObject.WorkFlowName.WorkflowName);
                            } else {
                                mbox("ERROR", "WorkFlowName Not Available", "WorkFlowName was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                            if (spObject.ProductionLineObject != undefined && spObject.ProductionLineObject.ProductionLineName != undefined) {
                                plflag = true;
                                plNameTF.setValue(spObject.ProductionLineObject.ProductionLineName);
                                refreshWCandEquipment();
                            } else {
                                mbox("ERROR", "ProductionLine Not Available", "ProductionLine was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                        } else {
                            mbox("ERROR", "Specification Object Not Found ", "Specification Object was not available for the selected Part and Please configure it in Designer Tab(Part).");
                        }
                    }
                }
            }
        }
        // Loading Parts
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "Bom";
        oAttributeMapData_part.Projection = {
            BomName: true,
            BomRevision: true
        };
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_part),
            dataType: "json",
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            success: function(data) {
                if (data != "") {
                    partData = data;
                    partDropBox.addItem(new sap.ui.core.ListItem({ text: "Select" }));
                    for (var i = 0; i < data.length; i++) {
                        partDropBox.addItem(new sap.ui.core.ListItem({ text: data[i].BomName + "__" + data[i].BomRevision }));
                    }
                    try {
                        partDropBox.fireChange();
                    } catch (e) {}
                } else {}
            }
        });
        var bomItemCols = {
            "cols": [{
                "ColumnName": "BomItemName",
                "BindingAttribute": "BomItemName",
                "width": "80px"
            }, {
                "ColumnName": "PlannedQty",
                "BindingAttribute": "PlannedQty",
                "width": "80px"
            }, {
                "ColumnName": "Level",
                "BindingAttribute": "Level",
                "width": "80px"
            }, {
                "ColumnName": "Sequence",
                "BindingAttribute": "Sequence",
                "width": "80px"
            }, {
                "ColumnName": "WeightByWeight",
                "BindingAttribute": "WeightByWeight",
                "width": "80px"
            }, {
                "ColumnName": "Classification",
                "BindingAttribute": "Classification",
                "width": "80px"
            }, {
                "ColumnName": "OverAge",
                "BindingAttribute": "OverAge",
                "width": "80px"
            }, {
                "ColumnName": "PartName",
                "BindingAttribute": "PartKey/PartName",
                "width": "80px"
            }, {
                "ColumnName": "PartRevision",
                "BindingAttribute": "PartKey/PartRevision",
                "width": "80px"
            }]
        };
        bomconsumptionPlanTable = new sap.ui.table.DataTable({
            title: "Bill Of Materials",
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var consumptionoModel = new sap.ui.model.json.JSONModel();
        bomconsumptionPlanTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            if (selectedRowIndex != -1) bomItemNumber = consumptionoModel.getProperty("BomItemName", selectedRowIndex);
            else bomItemNumber = null;
        });

        function refreshBomItems() {
            bomconsumptionPlanTable.unbindAggregation();
            bomconsumptionPlanTable.clearSelection();
            var viewData = {};
            var tempBom = partDropBox.getValue().split("__");
            if (tempBom.length == 2) {
                var bomData = {};
                bomData.EntityName = "BomItem";
                bomData.Condition = [{
                    ColumnName: "BomKey.BomName",
                    Value: tempBom[0],
                }, {
                    ColumnName: "BomKey.BomRevision",
                    Value: parseInt(tempBom[1])
                }]
                bomData.Projection = {
                    BomItemName: true,
                    Sequence: true,
                    Level: true,
                    PlannedQty: true,
                    WeightByWeight: true,
                    Classification: true,
                    OverAge: true,
                    PartKey: { PartName: true, PartRevision: true }
                };
                bomData.schemaName = schemaPackName;
                bomData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(bomData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(Data) {
                        consumptionoModel.setData({
                            rows: Data,
                            bomItemCols: bomItemCols
                        });
                        bomconsumptionPlanTable.setModel(consumptionoModel);
                        bomconsumptionPlanTable.bindAggregation("columns", "/bomItemCols/cols", function(sId, oContext) {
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
                        bomconsumptionPlanTable.bindRows("/rows");
                    }
                });
            }
        }

        function createBomItems() {
            var partDrop = partDropBox.getValue();
            var bomsplit = partDrop.split("__");
            if (partDrop != null && partDrop != "") {
                var bomData = {};
                var createJSONData = {};
                bomData.BomName = bomsplit[0];
                bomData.BomRevision = bomsplit[1];
                bomData.Cmd = 'CreateBom';
                bomData.schemaName = schemaPackName;
                bomData.cdsName = cdsName;
                createJSONData.JSONEntityData = bomData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateBomItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        refreshPendingItem();
                        serverResponse.setText("Bom Items Created Successfully");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Invalid Service Name");
                    },
                });
            }
        }
        bomwoahPlanTable = new sap.ui.table.DataTable({
            title: "Issued Bom Items",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        oControl = new sap.ui.commons.TextView().bindProperty("text", "BomItemName");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "BomItemName"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "BomItemName",
            filterProperty: "BomItemName",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "PlannedQty");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PlannedQty"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "PlannedQty",
            filterProperty: "PlannedQty",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Level");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Level"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "Level",
            filterProperty: "Level",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Sequence");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Sequence"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "Sequence",
            filterProperty: "Sequence",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "WeightByWeight");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "WeightByWeight"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "WeightByWeight",
            filterProperty: "WeightByWeight",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Classification");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Classification"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "Classification",
            filterProperty: "Classification",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "OverAge");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "OverAge"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "OverAge",
            filterProperty: "OverAge",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "PartKey/PartName");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PartName"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "PartName",
            filterProperty: "PartName",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "PartKey/PartRevision");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PartRevision"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "PartRevision",
            filterProperty: "PartRevision",
        }));
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Status"
            }),
            template: new sap.ui.commons.TextView({ width: "150px" }).bindProperty("text", "Status", function(cellValue) {
                switch (cellValue) {
                    case 'DELETE_INITIATED':
                        backgroundColor = 'Salmon';
                        break;
                    case 'ISSUED':
                        backgroundColor = 'LightGreen';
                        break;
                    case 'REPLACE_INITIATED':
                        backgroundColor = 'LightSkyBlue';
                        break;
                    default:
                        backgroundColor = 'white';
                }
                cellId = this.getId();
                $("#" + cellId).parent().parent().parent().css("background-color", backgroundColor);
                return cellValue;
            }),
            width: "130px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Action_Requested");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Action_Requested"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "Action_Requested",
            filterProperty: "Action_Requested",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "RequestedTime");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "RequestedTime"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "RequestedTime",
            filterProperty: "RequestedTime",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Comments");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Comments"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "Comments",
            filterProperty: "Comments",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ActionCompleted");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ActionCompleted"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "ActionCompleted",
            filterProperty: "ActionCompleted",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ActionUser");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ActionUser"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "ActionUser",
            filterProperty: "ActionUser",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ActionCompletedTime");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ActionCompletedTime"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "ActionCompletedTime",
            filterProperty: "ActionCompletedTime",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ChangeQuantity");
        bomwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ChangeQuantity"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "ChangeQuantity",
            filterProperty: "ChangeQuantity",
        }));
        bomEditorModel = new sap.ui.model.json.JSONModel();

        function refreshPendingItem() {
            var viewData = {};
            var tempBom = partDropBox.getValue().split("__");
            bomwoahPlanTable.unbindAggregation();
            bomwoahPlanTable.clearSelection();
            if (tempBom.length == 2) {
                var bomData = {};
                bomData.EntityName = "BomEditor";
                bomData.Condition = [{
                    ColumnName: "BomKey.BomName",
                    Value: tempBom[0],
                }, {
                    ColumnName: "BomKey.BomRevision",
                    Value: parseInt(tempBom[1])
                }];
                bomData.Projection = {
                    BomEditorKey: true,
                    BomItemName: true,
                    Sequence: true,
                    Level: true,
                    PlannedQty: true,
                    WeightByWeight: true,
                    Classification: true,
                    OverAge: true,
                    PartKey: { PartName: true, PartRevision: true },
                    BomKey: { BomName: true, BomRevision: true },
                    Status: true,
                    Action_Requested: true,
                    RequestedTime: true,
                    RequestedBy: true,
                    Comments: true,
                    ActionCompleted: true,
                    ActionUser: true,
                    ActionCompletedTime: true,
                    ChangeQuantity: true
                };
                bomData.TimeZone = [{
                    ColumnName: "RequestedTime"
                }, {
                    ColumnName: "ActionCompletedTime"
                }];
                bomData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                bomData.schemaName = schemaPackName;
                bomData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(bomData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(Data) {
                        if (Data != null && Data.length > 0) {
                            replaceItem.setEnabled(true);
                            removeItem.setEnabled(true);
                            addItem.setEnabled(true);
                            saveAsBomItem.setEnabled(true);
                            createBomItem.setEnabled(false);
                        } else {
                            bomflag = false;
                            replaceItem.setEnabled(true);
                            removeItem.setEnabled(true);
                            addItem.setEnabled(true);
                            saveAsBomItem.setEnabled(true);
                            createBomItem.setEnabled(true);
                        }
                        bomEditorModel.setData({ contextRows: Data });
                        bomwoahPlanTable.setModel(bomEditorModel);
                        bomwoahPlanTable.bindRows("/contextRows");
                        $(document).ready(function() {
                            colorRows();
                            colorRows(); // Color Rows initially
                        });
                    }
                });
            }
        }
        bomwoahPlanTable.onAfterRendering = function() {
            if (sap.ui.table.Table.prototype.onAfterRendering) {
                sap.ui.table.Table.prototype.onAfterRendering.apply(this, arguments);
            }
            var cols = this.getColumns();
            for (var i = 0; i < cols.length; i++) {
                var th = this.$().find('.sapUiTableColHdr').find('.sapUiTableCol');
                $(th[i]).addClass("yellow");
                var rows = this.$().find('.sapUiTableTr');
                for (var j = 0; j < rows.length; j++) {
                    var r = rows[j];
                    var tds = $(r).find('td');
                    $(tds[i]).addClass("yellow");
                }
            }
        }

        function colorRows() {
            console.log("sample");
            var rowCount = bomwoahPlanTable.getVisibleRowCount(); //number of visible rows
            var rowStart = bomwoahPlanTable.getFirstVisibleRow(); //starting Row index
            var currentRowContext;
            for (var i = 0; i < rowCount; i++) {
                currentRowContext = bomwoahPlanTable.getContextByIndex(rowStart + i); //content
                // Remove Style class else it will overwrite
                bomwoahPlanTable.getRows()[i].$().removeClass("yellow");
                bomwoahPlanTable.getRows()[i].$().removeClass("green");
                bomwoahPlanTable.getRows()[i].$().removeClass("red");
                var cellValue = bomEditorModel.getProperty("Status", currentRowContext); // Get Amount
                // Set Row color conditionally
                if (Status = 'ISSUED') {
                    console.log("a", Status);
                    bomwoahPlanTable.getRows()[i].$().addClass("blue");
                } else if (Status = 'REPLACE_INITIATED') {
                    console.log("b", Status);
                    bomwoahPlanTable.getRows()[i].$().addClass("yellow");
                } else if (Status = 'DELETE_INITIATED') {
                    console.log("c", Status);
                    bomwoahPlanTable.getRows()[i].$().addClass("red");
                }
            }
        }
        //*******************************************Save As Functionality Start Here*******************************************
        var itemNameLabel = new sap.ui.commons.Label({
            text: "Bom Name:"
        });
        var itemSampleLabel = new sap.ui.commons.Label({
            text: ""
        });
        var itemNameTF = new sap.ui.commons.TextField({
            tooltip: "Bom Name",
            editable: true,
            change: function() {
                itemNameFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.length > ValidationLimits.ATA_166_SAVE_AS_ITEM_LENGTH) mbox("ERROR", "Bom Name", ValidationMessages.ATA_0091_SAVE_AS_ITEM_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Bom Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "Bom Name", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Bom Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else {
                    itemNameFlag = true;
                    this.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var itemRevisionLabel = new sap.ui.commons.Label({
            text: "Bom Revision:"
        });
        var itemRevisionTF = new sap.ui.commons.TextField({
            tooltip: "Bom Revision",
            editable: true,
            change: function() {
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.length > ValidationLimits.ATA_144_DCS_DCS_TYPE_MAX_LENGTH) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0056_DCS_DCS_TYPE_MAX_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        bomsaveAsResponse = new sap.ui.commons.TextView({
            tooltip: "Results"
        });
        var itemNameBtn = new sap.ui.commons.Button({
            text: "Save",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createSaveAs
        });
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        initializeSaveAs();

        function initializeSaveAs() {
            bomsaveAsDialog = new sap.ui.commons.Dialog();
            bomsaveAsDialog.setKeepInWindow(true);
            bomsaveAsDialog.setTitle("Save As");
            bomsaveAsDialog.setWidth("500px");
            bomsaveAsDialog.setHeight("200px");
            bomsaveAsDialog.setAutoClose(false);
            bomsaveAsDialog.addButton(buttonClose);
        }
        bomsaveAsLayout = new sap.ui.commons.layout.MatrixLayout();

        function setSaveAsComponents() {
            bomsaveAsDialog.removeAllContent();
            bomsaveAsLayout.removeAllRows();
            bomsaveAsLayout.createRow(itemNameLabel, itemNameTF);
            var objectkeyvalue = partDropBox.getValue().split("__");
            itemNameTF.setValue(objectkeyvalue[0]);
            itemRevisionTF.setValue(objectkeyvalue[1]);
            bomsaveAsLayout.createRow(itemRevisionLabel, itemRevisionTF, itemNameBtn);
            bomsaveAsLayout.createRow(bomsaveAsResponse);
            bomsaveAsDialog.addContent(bomsaveAsLayout);
            bomsaveAsDialog.setModal(true);
        }

        function createSave() {
            setSaveAsComponents()
            bomsaveAsResponse.setText("");
            bomsaveAsDialog.open();
        }

        function createSaveAs() {
            if (validationInputField()) {
                var createJSONData = {};
                var entityName = "Bom";
                var jsonData = {};
                var objectkeyvalue = partDropBox.getValue().split("__");
                if (objectkeyvalue[0] != null && objectkeyvalue[0] != "" && objectkeyvalue[0] != entityName) {
                    if (validationSaveAS(entityName)) {
                        if (partDropBox.getValue() != itemNameTF.getValue() + "__" + itemRevisionTF.getValue()) {
                            jsonData.EntityName = entityName;
                            jsonData.PrevKey = partDropBox.getValue();
                            jsonData.SessionUser = sessionUserId;
                            jsonData.Cmd = 'SaveAs';
                            jsonData.KeyData = itemNameTF.getValue() + "__" + itemRevisionTF.getValue();
                            createJSONData.JSONEntityData = jsonData;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/shopfloor/CreateBomItems.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                                success: function(response) {
                                    bomsaveAsResponse.setText(response);
                                },
                                error: function(response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) bomsaveAsResponse.setText(JSON.stringify(response.responseText));
                                    else bomsaveAsResponse.setText("Invalid Service Name");
                                },
                            });
                        } else bomsaveAsResponse.setText("Please Change the Item Value");
                    } else bomsaveAsResponse.setText("Please Enter the Valid Data");
                } else {
                    bomsaveAsResponse.setText("Please Check the Fields");
                }
            }
        }

        function validationSaveAS(entityName) {
            var validation = false;
            if (entityName == "Bom") {
                if (itemNameTF.getValue().trim() != null && itemNameTF.getValue().trim() != "" && itemRevisionTF.getValue().trim() != null && itemRevisionTF.getValue().trim() != "") validation = true;
            }
            return validation;
        }

        function validationInputField() {
            if (itemNameTF.getValue().length > ValidationLimits.ATA_166_SAVE_AS_ITEM_LENGTH) {
                mbox("ERROR", "Item Name", ValidationMessages.ATA_0091_SAVE_AS_ITEM_ERROR);
                return false;
            }
            return true;
        }
        //******************************Save As ends Here*************************************//
        function refreshWCandEquipment() {}

        function createNewWorkOrders() {}

        function submitWorkOrders() {}
        var woahCols = {};
        var woahHistoryCols = {};
        var woahHistoryModel = new sap.ui.model.json.JSONModel();
        var woahHistoryTable = new sap.ui.table.DataTable({
            visibleRowCount: 12,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var searchLabel = new sap.ui.commons.Label({
            text: "Search Work Order:",
        });
        // this function is use to search result.
        var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        unitStatusCellMLC.setColSpan(2);
        unitStatusCellMLC.addContent(woahHistoryTable);
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        var serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC1.setColSpan(1);
        serverResponseMLC1.addContent(ServerResponse);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        bomwoahPlanTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            if (selectedRowIndex != -1) {
                bomItemStatus = bomEditorModel.getProperty("Status", selectedRowIndex);
                var actionCompleted = bomEditorModel.getProperty("ActionCompleted", selectedRowIndex);
                console.log("is", IS_WOAPPROVER);
                if (bomItemStatus != 'ISSUED' && IS_WOAPPROVER && actionCompleted == "FALSE") {
                    submitForApp.setEnabled(true);
                    bomEditorCommentButton.setEnabled(true);
                    selectBomEditorKey = bomEditorModel.getProperty("BomEditorKey", selectedRowIndex);
                } else {
                    submitForApp.setEnabled(false);
                    bomEditorCommentButton.setEnabled(false);
                    bomItemStatus = null;
                    selectBomEditorKey = null;
                }
            } else {}
        });
        var bomEditorCommentLabel = new sap.ui.commons.Label();
        bomEditorCommentLabel.setText("Enter Comments");
        var bomEditorCommentText = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '390px'
        });
        var bomEditorCommentLbl = new sap.ui.commons.Label();
        var bomEditorButton = new sap.ui.commons.Button({
            text: "Save Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (validateComments()) {
                    var bomData = {};
                    var createJSONData = {};
                    bomData.BomEditorKey = selectBomEditorKey;
                    bomData.SessionUser = sessionUserId;
                    bomData.Comments = bomEditorCommentText.getValue();
                    bomData.Cmd = "Comments";
                    createJSONData.JSONEntityData = bomData;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/CreateBomItems.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(data) {
                            refreshPendingItem();
                            bomEditorcommentsDialog.close();
                            serverResponse.setText("BomItem Remove Request Send Successfully");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                            else serverResponse.setText("Invalid Service Name");
                        },
                    });
                }
            }
        });
        var bomEditorcommentsLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '500px',
            columns: 2,
            widths: ['100px', '400px']
        });
        var bomEditorcommentsDialog = new sap.ui.commons.Dialog({ modal: true });
        bomEditorcommentsDialog.setKeepInWindow(true);
        bomEditorcommentsDialog.setWidth("550px");
        bomEditorcommentsDialog.setHeight("200px");
        bomEditorcommentsDialog.setAutoClose(true);
        bomEditorcommentsDialog.setTitle("Comments");
        var replacebuttonClose = new sap.ui.commons.Button({
            text: "Close Item",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                refreshPendingItem();
                bomEditorcommentsDialog.close();
            }
        });
        bomEditorcommentsDialog.addButton(replacebuttonClose);
        var bomEditorCommentButton = new sap.ui.commons.Button({
            text: "Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                if (selectBomEditorKey != null) {
                    bomEditorcommentsDialog.removeAllContent();
                    bomEditorcommentsLayout.removeAllRows();
                    var bomEditorCommentLabel = new sap.ui.commons.Label();
                    bomEditorCommentLabel.setText("Enter Comments");
                    bomEditorcommentsLayout.createRow(bomEditorCommentLabel, bomEditorCommentText);
                    bomEditorcommentsLayout.createRow(bomEditorCommentLbl, bomEditorButton);
                    bomEditorcommentsDialog.addContent(bomEditorcommentsLayout);
                    bomEditorcommentsDialog.open();
                } else {
                    serverResponse.setText("Please Select The Row to Insert the Comments");
                }
            }
        });

        function validateComments() {
            if (bomEditorCommentText.getValue() == null || bomEditorCommentText.getValue() == undefined || bomEditorCommentText.getValue() == '') {
                mbox("ERROR", "Comments", "Comments Should Not Be Empty");
                return false;
            }
            return true;
        }
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        var consumptionPlanMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var wcEqMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        layout.createRow(partLabel, partDropBox, saveAsBomItem);
        consumptionPlanMLC.addContent(bomconsumptionPlanTable);
        consumptionPlanMLC.setColSpan(8);
        layout.createRow(consumptionPlanMLC);
        var submitMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        submitMLC.setColSpan(4);
        var layout1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '450px',
            columns: 4,
            widths: ['150px', '100px', '100px', '100px']
        });
        layout1.createRow(createBomItem, addItem, replaceItem, removeItem);
        submitMLC.addContent(layout1);
        layout.createRow(submitMLC);
        var woahMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        woahMLC.setColSpan(8);
        woahMLC.addContent(bomwoahPlanTable);
        layout.createRow(woahMLC);
        var conetentMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        conetentMLC1.setColSpan(3);
        var layout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '650px',
            columns: 3,
            widths: ['350px', '100px', '150px']
        });
        layout2.createRow(submitForApp, bomEditorCommentButton);
        conetentMLC1.addContent(layout2);
        layout.createRow(conetentMLC1)
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        return layout;
    }
});