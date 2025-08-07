var bmrItemName = null;
sap.ui.jsview("com.atachi.base.shopfloor.bmrEditor_modification", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmrEditor_modification";
    },
    createContent: function(oController) {
        // creating layout for unit history.
        console.log("Screen: bmreditor_modification");
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['160px', '160px', '160px', '160px', '160px', '130px', '130px', '10px']
        });
        var sequenceId = null;
        var partLabel = new sap.ui.commons.Label({
            text: "Select Bmr :",
            labelFor: "partsDropbox"
        });
        var bmrDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        bmrDropBox.setPlaceholder("Select Bmr");
        var createBmrItem = new sap.ui.commons.Button({
            text: "Create BmrItems",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createBmrItems,
            enabled: false
        });
        var saveAsBmrItem = new sap.ui.commons.Button({
            text: "SaveAs",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createSave,
            enabled: false
        });
        var addItem = new sap.ui.commons.Button({
            text: "Add/Remove/Replace",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addDetail,
            enabled: false
        });
      
        function inputChecks() {
            addItem.setEnabled(true);
            saveAsBmrItem.setEnabled(true);
            createBmrItem.setEnabled(true);
        }

        function inputNotChecks() {
            addItem.setEnabled(false);
            saveAsBmrItem.setEnabled(false);
            createBmrItem.setEnabled(false);
        }
        var bmrViewMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var bmrViewReplaceMLC = new sap.ui.commons.layout.MatrixLayoutCell();

        function addDetail() {
            if (bmrItemName != null) {
                setAddComponents()
                bmrAddAsDialog.open();
            } else {
                serverResponse.setText("Please Select The Row");
            }
        }
        var addbuttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function(oControlEvent) {
                oControlEvent.getSource().getParent().close();
                refreshPendingItem();
                refreshBmrItems();
            }
        });
        initializeAdd();

        function initializeAdd() {
            bmrAddAsDialog = new sap.ui.commons.Dialog();
            bmrAddAsDialog.setKeepInWindow(true);
            bmrAddAsDialog.setTitle("BMR Editor");
            bmrAddAsDialog.setWidth("800px");
            bmrAddAsDialog.setHeight("650px");
            bmrAddAsDialog.setShowCloseButton(false);
            bmrAddAsDialog.addButton(addbuttonClose);
        }
        bmraddAsLayout = new sap.ui.commons.layout.MatrixLayout();

        function setAddComponents() {
            bmrAddAsDialog.setModal(true);
            bmrAddAsDialog.removeAllContent();
            bmraddAsLayout.removeAllRows();
            bmraddAsLayout.createRow(bmrViewMLC);
            bmrAddAsDialog.addContent(bmraddAsLayout);
            objectKeyGlobal = "BmrItem";
            bmr_panel_view = createPanelAndView("Add Bmr Item", "com.atachi.base.shopfloor.bomitem.bmritem_modification");
            bmrViewMLC.removeAllContent();
            bmrViewMLC.setColSpan(3);
            bmrViewMLC.addContent(bmr_panel_view);
        }

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
            refreshBmrItems();
            refreshPendingItem();
        }
        //*****************************Comment For BmrItem Replace **************************//
        function closeDialog1(oControlEvent) {
            console.log("Hi");
            refreshPendingItem();
            refreshBmrItems();
            oControlEvent.getSource().getParent().close();
        }
        var bmrcommentsDialog = new sap.ui.commons.Dialog({ modal: true });
        bmrcommentsDialog.setKeepInWindow(true);
        bmrcommentsDialog.setWidth("550px");
        bmrcommentsDialog.setHeight("500px");
        bmrcommentsDialog.setTitle("Replace Item");
        bmrcommentsDialog.setAutoClose(false);
        bmrcommentsDialog.setShowCloseButton(false);
        var replacebuttonClose = new sap.ui.commons.Button({
            text: "Close Item",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                refreshPendingItem();
                bmrcommentsDialog.close();
            }
        });
        bmrcommentsDialog.addButton(replacebuttonClose);
        bmrcommentsDialog.setDefaultButton(replacebuttonClose);
        var bmrcommentsLayout = new sap.ui.commons.layout.MatrixLayout();
      
        //*****************************Comment Ends Here**************************//
      
        function submitForApproval() {
            var bmrData = {};
            if (selectBmrEditorKey != null) {
                var createJSONData = {};
                bmrData.BmrEditorKey = selectBmrEditorKey;
                bmrData.SessionUser = sessionUserId;
                bmrData.Cmd = bmrItemStatus;
                createJSONData.JSONEntityData = bmrData;
                createJSONData.KeyData = {
                    BmrItemName: selectBmrItemName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateBmrItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        refreshBmrItems();
                        refreshPendingItem();
                        serverResponse.setText("BmrItem Request Send Successfully");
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
        bmrDropBox.attachChange(function() {
            if (bmrDropBox.getValue() == "Select") {
                saveAsBmrItem.setEnabled(false);
                addItem.setEnabled(false);
                createBmrItem.setEnabled(false);
                refreshBmrItems();
                bmrwoahPlanTable.unbindRows();
            } else {
                refreshBmrItems();
                refreshPendingItem();
            }
        });
        // Loading Parts
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "Bmr";
        oAttributeMapData_part.Projection = {
            BmrName: true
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
                    bmrDropBox.addItem(new sap.ui.core.ListItem({ text: "Select" }));
                    for (var i = 0; i < data.length; i++) {
                        bmrDropBox.addItem(new sap.ui.core.ListItem({ text: data[i].BmrName }));
                    }
                    try {
                        bmrDropBox.fireChange();
                    } catch (e) {}
                } else {}
            }
        });
        var bmrItemCols = {
            "cols": [{
                "ColumnName": "BmrItemName",
                "BindingAttribute": "BmrItemName",
                "width": "80px"
            }, {
                "ColumnName": "BmrName",
                "BindingAttribute": "BmrName/BmrName",
                "width": "80px"
            }, {
                "ColumnName": "WorkInstructionName1",
                "BindingAttribute": "WorkInstructionName1",
                "width": "80px"
            }, {
                "ColumnName": "WorkInstructionName2",
                "BindingAttribute": "WorkInstructionName2",
                "width": "80px"
            }, {
                "ColumnName": "EquipmentName1",
                "BindingAttribute": "EquipmentName1",
                "width": "80px"
            }, {
                "ColumnName": "EquipmentName2",
                "BindingAttribute": "EquipmentName2",
                "width": "80px"
            }, {
                "ColumnName": "DCSName1",
                "BindingAttribute": "DCSName1",
                "width": "80px"
            }, {
                "ColumnName": "DCSName2",
                "BindingAttribute": "DCSName2",
                "width": "80px"
            }, {
                "ColumnName": "LCC1",
                "BindingAttribute": "LCC1",
                "width": "80px"
            }, {
                "ColumnName": "LCC2",
                "BindingAttribute": "LCC2",
                "width": "80px"
            }, {
                "ColumnName": "LCC3",
                "BindingAttribute": "LCC3",
                "width": "80px"
            }, {
                "ColumnName": "YCR1",
                "BindingAttribute": "YCR1",
                "width": "80px"
            }, {
                "ColumnName": "YCR2",
                "BindingAttribute": "YCR2",
                "width": "80px"
            }, {
                "ColumnName": "YCR3",
                "BindingAttribute": "YCR3",
                "width": "80px"
            }, {
                "ColumnName": "PDS1",
                "BindingAttribute": "PDS1",
                "width": "80px"
            }, {
                "ColumnName": "PDS2",
                "BindingAttribute": "PDS2",
                "width": "80px"
            }, {
                "ColumnName": "PDS3",
                "BindingAttribute": "PDS3",
                "width": "80px"
            }, {
                "ColumnName": "FileName",
                "BindingAttribute": "FileName",
                "width": "80px"
            }, {
                "ColumnName": "FileName1",
                "BindingAttribute": "FileName1",
                "width": "80px"
            }]
        };
        bmrconsumptionPlanTable = new sap.ui.table.DataTable({
            title: "BMR Items",
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var consumptionoModel = new sap.ui.model.json.JSONModel();
        bmrconsumptionPlanTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            if (selectedRowIndex != -1) {
                bmrItemName = consumptionoModel.getProperty("BmrItemName", selectedRowIndex);
                objectKeyGlobal = bmrItemName;
                console.log("obj" + objectKeyGlobal);
            } else bmrItemName = null;
            console.log("obj" + objectKeyGlobal);
        });

        function refreshBmrItems() {
            bmrconsumptionPlanTable.unbindAggregation();
            bmrconsumptionPlanTable.clearSelection();
            var viewData = {};
            var tempBmr = bmrDropBox.getValue();
            var bmrData = {};
            bmrData.EntityName = "BmrItem";
            bmrData.Condition = [{
                ColumnName: "BmrName.BmrName",
                Value: tempBmr,
            }]
            bmrData.Projection = {
                BmrItemName: true,
                BmrName: { BmrName: true },
                OperationName: true,
                WorkInstructionName1: true,
                WorkInstructionName2: true,
                EquipmentName1: true,
                EquipmentName2: true,
                DCSName1: true,
                DCSName2: true,
                LCC1: true,
                LCC2: true,
                LCC3: true,
                YCR1: true,
                YCR2: true,
                YCR3: true,
                PDS1: true,
                PDS2: true,
                PDS3: true,
                FileName: true,
                FileName1: true
            };
            bmrData.schemaName = schemaPackName;
            bmrData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(bmrData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(Data) {
                    consumptionoModel.setData({
                        rows: Data,
                        bmrItemCols: bmrItemCols
                    });
                    bmrconsumptionPlanTable.setModel(consumptionoModel);
                    bmrconsumptionPlanTable.bindAggregation("columns", "/bmrItemCols/cols", function(sId, oContext) {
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
                    bmrconsumptionPlanTable.bindRows("/rows");
                }
            });
        }

        function createBmrItems() {
            var partDrop = bmrDropBox.getValue();
            if (partDrop != null && partDrop != "") {
                var bmrData = {};
                var createJSONData = {};
                bmrData.BmrName = partDrop;
                bmrData.Cmd = 'CreateBmr';
                createJSONData.JSONEntityData = bmrData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateBmrItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        refreshPendingItem();
                        serverResponse.setText("Bmr Items Created Successfully");
                    },
                    error: function(response) {
                        refreshPendingItem();
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Bmr Items Created Successfully");
                    },
                });
            }
        }
        bmrwoahPlanTable = new sap.ui.table.DataTable({
            title: "Issued Bmr Items",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        //BmrEditorKey
        oControl = new sap.ui.commons.TextView().bindProperty("text", "BmrItemName");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "BmrItemName"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "BmrItemName",
            filterProperty: "BmrItemName",
        }));
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Status"
            }),
            template: new sap.ui.commons.TextView({ width: "150px" }).bindProperty("text", "Status", function(cellValue) {
                switch (cellValue) {
                    case 'DELETED':
                        backgroundColor = 'Salmon';
                        break;
                    case 'Active':
                        backgroundColor = 'LightGreen';
                        break;
                    case 'Obsolete':
                        backgroundColor = 'LightSkyBlue';
                        break;
                    default:
                        backgroundColor = 'white';
                }
                cellId = this.getId();
                $("#" + cellId).parent().parent().css("background-color", backgroundColor);
                return cellValue;
            }),
            width: "130px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Action_Requested");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Action_Requested"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "Action_Requested",
            filterProperty: "Action_Requested",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "BmrName/BmrName");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "BmrName"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "BmrName",
            filterProperty: "BmrName",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "OperationName");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "OperationName"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "OperationName",
            filterProperty: "OperationName",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "WorkInstructionName1");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "WorkInstructionName1"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "WorkInstructionName1",
            filterProperty: "WorkInstructionName1",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "WorkInstructionName2");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "WorkInstructionName2"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "WorkInstructionName2",
            filterProperty: "WorkInstructionName2",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "EquipmentName1");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "EquipmentName1"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "EquipmentName1",
            filterProperty: "EquipmentName1",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "EquipmentName2");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "EquipmentName2"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "EquipmentName2",
            filterProperty: "EquipmentName2",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "DCSName1");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "DCSName1"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "DCSName1",
            filterProperty: "DCSName1",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "DCSName2");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "DCSName2"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "DCSName2",
            filterProperty: "DCSName2",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "LCC1");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "LCC1"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "LCC1",
            filterProperty: "LCC1",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "LCC2");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "LCC2"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "LCC2",
            filterProperty: "LCC2",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "LCC3");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "LCC3"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "LCC3",
            filterProperty: "LCC3",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "YCR1");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "YCR1"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "YCR1",
            filterProperty: "YCR1",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "YCR2");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "YCR2"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "YCR2",
            filterProperty: "YCR2",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "YCR3");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "YCR3"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "YCR3",
            filterProperty: "YCR3",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "PDS1");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PDS1"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "PDS1",
            filterProperty: "PDS1",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "PDS2");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PDS2"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "PDS2",
            filterProperty: "PDS2",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "PDS3");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PDS3"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "PDS3",
            filterProperty: "PDS3",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "FileName");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "FileName"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "FileName",
            filterProperty: "FileName",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "FileName1");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "FileName1"
            }),
            template: oControl,
            width: "120px",
            sortProperty: "FileName1",
            filterProperty: "FileName1",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "RequestedTime");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "RequestedTime"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "RequestedTime",
            filterProperty: "RequestedTime",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Comments");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Comments"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "Comments",
            filterProperty: "Comments",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ActionCompleted");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ActionCompleted"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "ActionCompleted",
            filterProperty: "ActionCompleted",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ActionUser");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ActionUser"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "ActionUser",
            filterProperty: "ActionUser",
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ActionCompletedTime");
        bmrwoahPlanTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ActionCompletedTime"
            }),
            template: oControl,
            width: "80px",
            sortProperty: "ActionCompletedTime",
            filterProperty: "ActionCompletedTime",
        }));
        bmrEditorModel = new sap.ui.model.json.JSONModel();

        function refreshPendingItem() {
            var viewData = {};
            var tempBmr = bmrDropBox.getValue();
            bmrwoahPlanTable.unbindAggregation();
            bmrwoahPlanTable.clearSelection();
            var bmrData = {};
            bmrData.EntityName = "BmrEditor";
            bmrData.Condition = [{
                ColumnName: "BmrName.BmrName",
                Value: tempBmr,
            }];
            bmrData.Projection = {
                BmrEditorKey: true,
                BmrItemName: true,
                BmrName: { BmrName: true },
                OperationName: true,
                WorkInstructionName1: true,
                WorkInstructionName2: true,
                EquipmentName1: true,
                EquipmentName2: true,
                DCSName1: true,
                DCSName2: true,
                LCC1: true,
                LCC2: true,
                LCC3: true,
                YCR1: true,
                YCR2: true,
                YCR3: true,
                PDS1: true,
                PDS2: true,
                PDS3: true,
                FileName: true,
                FileName1: true,
                Status: true,
                Action_Requested: true,
                RequestedTime: true,
                RequestedBy: true,
                Comments: true,
                ActionCompleted: true,
                ActionUser: true,
                ActionCompletedTime: true
            };
            bmrData.TimeZone = [{
                ColumnName: "RequestedTime"
            }, {
                ColumnName: "ActionCompletedTime"
            }];
            bmrData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            bmrData.schemaName = schemaPackName;
            bmrData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(bmrData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(Data) {
                    if (Data != null && Data.length > 0) {
                        addItem.setEnabled(true);
                        saveAsBmrItem.setEnabled(true);
                        createBmrItem.setEnabled(false);
                    } else {
                        bmrflag = false;
                        addItem.setEnabled(true);
                        saveAsBmrItem.setEnabled(true);
                        createBmrItem.setEnabled(true);
                    }
                    bmrEditorModel.setData({ contextRows: Data });
                    bmrwoahPlanTable.setModel(bmrEditorModel);
                    bmrwoahPlanTable.bindRows("/contextRows");
                    $(document).ready(function() {
                        // Attach Scroll Handler
                        colorRows(); // Color Rows initially
                    });
                }
            });
        }
        function colorRows() {
            console.log("sample");
            var rowCount = bmrwoahPlanTable.getVisibleRowCount(); //number of visible rows
            var rowStart = bmrwoahPlanTable.getFirstVisibleRow(); //starting Row index
            var currentRowContext;
            for (var i = 0; i < rowCount; i++) {
                currentRowContext = bmrwoahPlanTable.getContextByIndex(rowStart + i); //content
                // Remove Style class else it will overwrite
                bmrwoahPlanTable.getRows()[i].$().removeClass("yellow");
                bmrwoahPlanTable.getRows()[i].$().removeClass("green");
                bmrwoahPlanTable.getRows()[i].$().removeClass("red");
                var cellValue = bmrEditorModel.getProperty("Status", currentRowContext); // Get Amount
                // Set Row color conditionally
                if (Status = 'CREATED') {
                    bmrwoahPlanTable.getRows()[i].$().addClass("blue");
                } else if (Status = 'REPLACE_INITIATED') {
                    bmrwoahPlanTable.getRows()[i].$().addClass("yellow");
                } else if (Status = 'DELETE_INITIATED') {
                    bmrwoahPlanTable.getRows()[i].$().addClass("red");
                }
            }
        }
        //*******************************************Save As Functionality Start Here*******************************************
        var itemNameLabel = new sap.ui.commons.Label({
            text: "Bmr Name:"
        });
        var itemSampleLabel = new sap.ui.commons.Label({
            text: ""
        });
        var itemNameTF = new sap.ui.commons.TextField({
            tooltip: "Bmr Name",
            editable: true,
            change: function() {
                itemNameFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.length > ValidationLimits.ATA_166_SAVE_AS_ITEM_LENGTH) mbox("ERROR", "Bmr Name", ValidationMessages.ATA_0091_SAVE_AS_ITEM_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Bmr Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "Bmr Name", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Bmr Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else {
                    itemNameFlag = true;
                    this.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        bmrsaveAsResponse = new sap.ui.commons.TextView({
            tooltip: "Results"
        });
        var itemNameBtn = new sap.ui.commons.Button({
            text: "Save",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createSaveAs
        });
        var buttonClose = new sap.ui.commons.Button({
            text: "close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        initializeSaveAs();

        function initializeSaveAs() {
            bmrsaveAsDialog = new sap.ui.commons.Dialog();
            bmrsaveAsDialog.setKeepInWindow(true);
            bmrsaveAsDialog.setTitle("Save As");
            bmrsaveAsDialog.setWidth("500px");
            bmrsaveAsDialog.setHeight("200px");
            bmrsaveAsDialog.setAutoClose(false);
            bmrsaveAsDialog.addButton(buttonClose);
            bmrsaveAsDialog.setModal(true);
        }
        bmrsaveAsLayout = new sap.ui.commons.layout.MatrixLayout();

        function setSaveAsComponents() {
            bmrsaveAsDialog.removeAllContent();
            bmrsaveAsLayout.removeAllRows();
            bmrsaveAsLayout.createRow(itemNameLabel, itemNameTF);
            itemNameTF.setValue(bmrDropBox.getValue());
            bmrsaveAsLayout.createRow(itemNameBtn);
            bmrsaveAsLayout.createRow(bmrsaveAsResponse);
            bmrsaveAsDialog.addContent(bmrsaveAsLayout);
        }

        function createSave() {
            setSaveAsComponents()
            bmrsaveAsResponse.setText("");
            bmrsaveAsDialog.open();
        }

        function createSaveAs() {
            if (validationInputField()) {
                var createJSONData = {};
                var entityName = "Bmr";
                var jsonData = {};
                var objectkeyvalue = bmrDropBox.getValue().split("__");
                if (objectkeyvalue[0] != null && objectkeyvalue[0] != "" && objectkeyvalue[0] != entityName) {
                    if (validationSaveAS(entityName)) {
                        if (bmrDropBox.getValue() != itemNameTF.getValue()) {
                            jsonData.EntityName = entityName;
                            jsonData.PrevKey = bmrDropBox.getValue();
                            jsonData.SessionUser = sessionUserId;
                            jsonData.Cmd = 'SaveAs';
                            jsonData.KeyData = itemNameTF.getValue();
                            createJSONData.JSONEntityData = jsonData;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/shopfloor/CreateBmrItems.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                                success: function(response) {
                                    bmrsaveAsResponse.setText(response);
                                },
                                error: function(response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) bmrsaveAsResponse.setText(JSON.stringify(response.responseText));
                                    else bmrsaveAsResponse.setText("Invalid Service Name");
                                },
                            });
                        } else bmrsaveAsResponse.setText("Please Change the Item Value");
                    } else bmrsaveAsResponse.setText("Please Enter the Valid Data");
                } else {
                    bmrsaveAsResponse.setText("Please Check the Fields");
                }
            }
        }

        function validationSaveAS(entityName) {
            var validation = false;
            if (entityName == "Bmr") {
                if (itemNameTF.getValue().trim() != null && itemNameTF.getValue().trim() != "") validation = true;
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
            press: closeDialog1
        });
        bmrwoahPlanTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            if (selectedRowIndex != -1) {
                currentItemStatus = bmrEditorModel.getProperty("Status", selectedRowIndex);
                bmrItemStatus = bmrEditorModel.getProperty("Action_Requested", selectedRowIndex);
                var actionCompleted = bmrEditorModel.getProperty("ActionCompleted", selectedRowIndex);
                console.log("is", IS_WOAPPROVER);
                if (currentItemStatus == 'Active' && IS_WOAPPROVER && actionCompleted == "FALSE") {
                    submitForApp.setEnabled(true);
                    bmrEditorCommentButton.setEnabled(true);
                    selectBmrEditorKey = bmrEditorModel.getProperty("BmrEditorKey", selectedRowIndex);
                    selectBmrItemName = bmrEditorModel.getProperty("BmrItemName", selectedRowIndex);
                } else {
                    submitForApp.setEnabled(false);
                    bmrEditorCommentButton.setEnabled(false);
                    bmrItemStatus = null;
                    selectBmrEditorKey = null;
                    selectBmrItemName = null;
                }
            } else {}
        });
        var bmrEditorCommentLabel = new sap.ui.commons.Label();
        bmrEditorCommentLabel.setText("Enter Comments");
        var bmrEditorCommentText = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '390px'
        });
        var bmrEditorCommentLbl = new sap.ui.commons.Label();
        var bmrEditorButton = new sap.ui.commons.Button({
            text: "Save Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                console.log("s");
                var bmrData = {};
                var createJSONData = {};
                bmrData.BmrEditorKey = selectBmrEditorKey;
                bmrData.SessionUser = sessionUserId;
                bmrData.Comments = bmrEditorCommentText.getValue();
                bmrData.Cmd = "Comments";
                createJSONData.JSONEntityData = bmrData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateBmrItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        refreshPendingItem();
                        bmrEditorcommentsDialog.close();
                        serverResponse.setText("BmrItem Remove Request Send Successfully");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Invalid Service Name");
                    },
                });
            }
        });
        var bmrEditorcommentsLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '500px',
            columns: 2,
            widths: ['100px', '400px']
        });
        var bmrEditorcommentsDialog = new sap.ui.commons.Dialog({ modal: true });
        bmrEditorcommentsDialog.setKeepInWindow(true);
        bmrEditorcommentsDialog.setWidth("550px");
        bmrEditorcommentsDialog.setHeight("500px");
        bmrEditorcommentsDialog.setAutoClose(true);
        bmrEditorcommentsDialog.setTitle("Comments");
        var replacebuttonClose = new sap.ui.commons.Button({
            text: "Close Item",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                refreshPendingItem();
                bmrEditorcommentsDialog.close();
            }
        });
        bmrEditorcommentsDialog.addButton(replacebuttonClose);
        //	bmrEditorcommentsDialog.setDefaultButton(replacebuttonClose);						
        var bmrEditorCommentButton = new sap.ui.commons.Button({
            text: "Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                if (selectBmrEditorKey != null) {
                    bmrEditorcommentsDialog.removeAllContent();
                    bmrEditorcommentsLayout.removeAllRows();
                    var bmrEditorCommentLabel = new sap.ui.commons.Label();
                    bmrEditorCommentLabel.setText("Enter Comments");
                    bmrEditorcommentsLayout.createRow(bmrEditorCommentLabel, bmrEditorCommentText);
                    bmrEditorcommentsLayout.createRow(bmrEditorCommentLbl, bmrEditorButton);
                    bmrEditorcommentsDialog.addContent(bmrEditorcommentsLayout);
                    bmrEditorcommentsDialog.open();
                } else {
                    console.log("Ok");
                    serverResponse.setText("Please Select The Row to Insert the Comments");
                }
            }
        });
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        var consumptionPlanMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var wcEqMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        layout.createRow(partLabel, bmrDropBox, saveAsBmrItem);
        consumptionPlanMLC.addContent(bmrconsumptionPlanTable);
        consumptionPlanMLC.setColSpan(8);
        layout.createRow(consumptionPlanMLC);
        var submitMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        submitMLC.setColSpan(2);
        var layout1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '350px',
            columns: 2,
            widths: ['150px', '200px']
        });
        layout1.createRow(createBmrItem, addItem);
        submitMLC.addContent(layout1);
        layout.createRow(submitMLC);
        //layout.createRow(bmrconsumptionPlanTable);
        var woahMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        woahMLC.setColSpan(8);
        woahMLC.addContent(bmrwoahPlanTable);
        layout.createRow(woahMLC);
        var conetentMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        conetentMLC1.setColSpan(3);
        var layout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '650px',
            columns: 3,
            widths: ['370px', '100px', '150px']
        });
        layout2.createRow(submitForApp, bmrEditorCommentButton);
        conetentMLC1.addContent(layout2);
        layout.createRow(conetentMLC1)
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        return layout;
    }
});