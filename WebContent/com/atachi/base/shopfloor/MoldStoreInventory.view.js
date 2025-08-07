sap.ui.jsview("com.atachi.base.shopfloor.MoldStoreInventory", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.MoldStoreInventory";
    },
    createContent: function(oController) {
        console.log("MoldStoreInventory.view.js")
        var layout = new sap.ui.commons.layout.MatrixLayout({
            width: "auto",
            columns: 8,
            widths: ['180px', '180px', '180px', '180px', '180px']
        });
        var requestId = new sap.ui.commons.Label({
            text: "LOT Number :"
        })
        var requestCombo = new sap.ui.commons.DropdownBox({
            editable: true,
            change: function(oEvent) {
                mouldnumbercount = 0;
                MoldInventoryDataTable.setSelectedIndex(0)
                var requestid = requestCombo.getValue();
                if (requestid != 'Select' && requestid != undefined && requestid != null) {
                    requestCombo.setValueState(sap.ui.core.ValueState.Success);
                    console.log('Inside orderIds: ');
                    var oAttributeMapData = {};
                    oAttributeMapData.EntityName = "OrderRequest";
                    oAttributeMapData.Condition = [{
                        ColumnName: "LotNumber",
                        Value: requestid
                    }];
                    oAttributeMapData.Projection = {
                        PlanOrderNumber: true,
                        WorkOrderNumber: true,
                        Size: true,
                        Quantity: true
                    };
                    oAttributeMapData.schemaName = schemaPackName;
                    oAttributeMapData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                            console.log('Inside1: ', data);
                            if (data.length > 0) {
                                var planorder = data[0].PlanOrderNumber
                                var workorder = data[0].WorkOrderNumber
                                var size = data[0].Size
                                var quantity = data[0].Quantity
                                lottextfield.setValue(planorder);
                                workordertextfield.setValue(workorder);
                                if (size != null && size != "") {
                                    sizetextfield.setValue(size);
                                    MoldIssuetextfield.setEnabled(true);
                                    getMoldInventory(size);
                                    getEquipmentname(size)
                                } else {
                                    mbox("ERROR", "Size", "Mold Size is Not available");
                                }
                                Quantitytextfield.setValue(quantity)
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    sizetextfield.setValue('');
                    workordertextfield.setValue('');
                    lottextfield.setValue('');
                    Quantitytextfield.setValue('');
                    ServerResponse.setText('');
                    equipmentLayout.removeAllRows()
                    loadMoldInventory()
                }
            }
        });
        requestCombo.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        var equipmentButton = null;
        var selectedmoldnumber = null;
        equipmentButton = [];
        var lotnumberlable = new sap.ui.commons.Label({
            text: "PO Number :"
        })
        var lottextfield = new sap.ui.commons.TextField({
            editable: false,
        })
        var workordernumberlable = new sap.ui.commons.Label({
            text: "Work OrderNumber :"
        })
        var workordertextfield = new sap.ui.commons.TextField({
            editable: false,
        })
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var sizelable = new sap.ui.commons.Label({
            text: "Size :"
        })
        var sizetextfield = new sap.ui.commons.TextField({
            editable: false,
            /*liveChange : function(){
            	var size = sizetextfield.getValue();

            	console.log("sizesize"+size)
            	getEquipmentname(size)
            	
            }*/
        })
        var Quantitylable = new sap.ui.commons.Label({
            text: "Quantity :"
        })
        var Quantitytextfield = new sap.ui.commons.TextField({
            editable: false,
        })
        var MoldIssuetextfield = new sap.ui.commons.Button({
            text: "Mold Issue",
            enabled: true,
            press: moldIssuedDetails
        });
        var equipmentLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
            columns: 8,
            widths: ['130px', '130px', '130px', '130px', '130px', '130px', '130px', '130px']
        });
        var equipmentPanel = new sap.ui.commons.Panel({
            width: "1050px"
        });
        var equipmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
        equipmentCell.setColSpan(10);
        equipmentCell.addContent(equipmentPanel);
        var moldinventoryCols = {
            "cols": [
                /*{
                	"ColumnName" : "Mold Number",
                	"BindingAttribute" : "MoldNumber"
                },*/
                {
                    "ColumnName": "Mold Name",
                    "BindingAttribute": "MoldName"
                }, {
                    "ColumnName": "Mold Size",
                    "BindingAttribute": "MoldSize"
                }, {
                    "ColumnName": "Opening Balance",
                    "BindingAttribute": "OpeningBalance"
                }, {
                    "ColumnName": "Closing Balance",
                    "BindingAttribute": "ClosingBalance"
                }, {
                    "ColumnName": "Date",
                    "BindingAttribute": "Today"
                }, {
                    "ColumnName": "UOM",
                    "BindingAttribute": "UOM"
                }, {
                    "ColumnName": "Last Modified Date",
                    "BindingAttribute": "Date"
                }
            ]
        };
        var MoldInventoryDataTable = new sap.ui.table.DataTable({
            title: "Mold Inventory",
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        MoldInventoryDataTable.setWidth("1088px");
        var moldinventoryHistoryCols = {
            "cols": [{
                "ColumnName": "LOT Number",
                "BindingAttribute": "LOTNumber"
            }, {
                "ColumnName": "PO Number",
                "BindingAttribute": "PONumber"
            }, {
                "ColumnName": "Work OrderNumber",
                "BindingAttribute": "WorkOrderNumber"
            }, {
                "ColumnName": "Mold Size",
                "BindingAttribute": "MoldSize"
            }, {
                "ColumnName": "Mold Number",
                "BindingAttribute": "MoldNumber"
            }, {
                "ColumnName": "Date",
                "BindingAttribute": "Date"
            }, {
                "ColumnName": "SessionUserID",
                "BindingAttribute": "SessionUserId"
            }]
        };
        var MoldInventoryHistoryDataTable = new sap.ui.table.DataTable({
            title: "Mold Inventory History",
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        MoldInventoryHistoryDataTable.setWidth("1088px");
        loadOrderIds()
        loadMoldInventory()
        loadMoldInventoryHistory()

        function loadOrderIds() {
            requestCombo.removeAllItems()
            console.log('Inside orderIds: ');
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "OrderRequest";
            oAttributeMapData.Condition = [{
                ColumnName: "Status",
                Value: "Received"
            }];
            oAttributeMapData.Projection = {
                LotNumber: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    console.log('Inside1: ', data);
                    if (data.length > 0) {
                        requestCombo.addItem(new sap.ui.core.ListItem({
                            text: "Select"
                        }));
                        for (var k = 0; k < data.length; k++) {
                            requestCombo.addItem(new sap.ui.core.ListItem({
                                text: data[k].LotNumber
                            }));
                        }
                    } else {
                        requestCombo.removeAllItems()
                        requestCombo.addItem(new sap.ui.core.ListItem({
                            text: "Select"
                        }));
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadMoldInventory() {
            var viewData = {};
            viewData.EntityName = "MoldInventory";
            viewData.Projection = {
                MoldName: true,
                MoldSize: true,
                OpeningBalance: true,
                ClosingBalance: true,
                UOM: true,
                Date: true,
                Today: true
            };
            viewData.Limit = 500;
            viewData.TimeZone = [{
                ColumnName: "Date"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("datavalue", datavalue);
                    var materialUserModel = new sap.ui.model.json.JSONModel();
                    materialUserModel.setData({
                        rows: datavalue,
                        moldinventoryCols: moldinventoryCols
                    });
                    MoldInventoryDataTable.setModel(materialUserModel);
                    MoldInventoryDataTable.bindAggregation("columns", "/moldinventoryCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    MoldInventoryDataTable.setVisibleRowCount(10);
                    MoldInventoryDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function getMoldInventory(size) {
            var viewData = {};
            viewData.EntityName = "MoldInventory";
            viewData.Condition = [{
                ColumnName: "MoldSize",
                Value: size
            }];
            viewData.Projection = {
                MoldName: true,
                MoldSize: true,
                OpeningBalance: true,
                ClosingBalance: true,
                UOM: true,
                Date: true,
                Today: true
            };
            viewData.OrderBy = [{
                ColumnName: "Date",
                Desc: true
            }];
            viewData.Limit = 500;
            viewData.TimeZone = [{
                ColumnName: "Date"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("datavalue", datavalue);
                    if (datavalue.length > 0) {
                        var materialUserModel = new sap.ui.model.json.JSONModel();
                        materialUserModel.setData({
                            rows: datavalue,
                            moldinventoryCols: moldinventoryCols
                        });
                        MoldInventoryDataTable.setModel(materialUserModel);
                        MoldInventoryDataTable.bindAggregation("columns", "/moldinventoryCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        MoldInventoryDataTable.setVisibleRowCount(10);
                        MoldInventoryDataTable.bindRows("/rows");
                    } else {
                        mbox("INFORMATION", "MoldSize", "Selected MoldSize is Not Available in our Inventory");
                        equipmentLayout.removeAllRows()
                        loadMoldInventory()
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadMoldInventoryHistory() {
            var viewData = {};
            viewData.EntityName = "MoldInventoryHistory";
            viewData.Projection = {
                LOTNumber: true,
                PONumber: true,
                WorkOrderNumber: true,
                MoldSize: true,
                Quantity: true,
                MoldNumber: true,
                Date: true,
                SessionUserId: true
            };
            viewData.Limit = 500;
            viewData.TimeZone = [{
                ColumnName: "Date"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("datavalue", datavalue);
                    var materialUserModel = new sap.ui.model.json.JSONModel();
                    materialUserModel.setData({
                        rows: datavalue,
                        moldinventoryHistoryCols: moldinventoryHistoryCols
                    });
                    MoldInventoryHistoryDataTable.setModel(materialUserModel);
                    MoldInventoryHistoryDataTable.bindAggregation("columns", "/moldinventoryHistoryCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    MoldInventoryHistoryDataTable.setVisibleRowCount(10);
                    MoldInventoryHistoryDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function getEquipmentname(size) {
            var viewData = {};
            viewData.EntityName = "MoldNumbers";
            viewData.Condition = [{
                ColumnName: "MoldSize",
                Value: size
            }, {
                ColumnName: "Status",
                Value: 'Received'
            }];
            viewData.Projection = {
                MoldNumber: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log('equipmentButton.length: ', equipmentButton.length);
                    if (equipmentButton.length > 0) {
                        console.log('Restting equip arry11');
                        equipmentButton = null;
                        equipmentButton = [];
                        equipmentButton.length = 0;
                    }
                    for (var i = 0; i < data.length; i++) {
                        if (i == 0) {
                            console.log('Restting equip arry 1234');
                            equipmentButton = null;
                            equipmentButton = [];
                            equipmentButton.length = 1;
                        }
                        console.log("Equipments: " + data[i].MoldNumber);
                        equipmentButton[i] = new sap.ui.commons.Button({
                            text: data[i].MoldNumber,
                            width: "120px",
                            height: "50px",
                            press: selectedEquipmentName
                        });
                    }
                    if (equipmentButton.length > 0) {
                        console.log('Inside row create');
                        var equipLength = equipmentButton.length;
                        console.log('equipLength', equipLength);
                        var lengthvar = equipLength / 5;
                        console.log('lengthvar', lengthvar);
                        lengthvar = parseInt(lengthvar);
                        console.log('afteeer lengthvar', lengthvar);
                        equipmentLayout.removeAllRows();
                        for (var j = 0; j < equipmentButton.length; j++) {
                            equipmentLayout.createRow(equipmentButton[j], equipmentButton[j + 1], equipmentButton[j + 2], equipmentButton[j + 3], equipmentButton[j + 4], equipmentButton[j + 5], equipmentButton[j + 6], equipmentButton[j + 7], equipmentButton[j + 8]);
                            j = j + 7;
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function verifyInputField() {
            if (requestCombo.getValue() == '' || requestCombo.getValue() == null || requestCombo.getValue() == undefined || requestCombo.getValue() == 'Select') {
                requestCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "LOT Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (lottextfield.getValue() == null || lottextfield.getValue() == '') {
                lottextfield.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "PO Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (workordertextfield.getValue() == '' || workordertextfield.getValue() == null || workordertextfield.getValue() == undefined) {
                workordertextfield.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Work Order Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (sizetextfield.getValue() == '' || sizetextfield.getValue() == null) {
                sizetextfield.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Mold Size", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (Quantitytextfield.getValue() == '' || Quantitytextfield.getValue() == null || Quantitytextfield.getValue() == undefined) {
                Quantitytextfield.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }
        var validate = [];
        var mouldnumbercount = 0;

        function selectedEquipmentName(event) {
            var attrName = event.getSource().getText();
            var count = 0;
            if (validate.indexOf(attrName) > -1) {
                mbox("INFORMATION", "Mold Number", "This Mold Number is already Selected");
                return false;
            } else {
                validate.push(attrName);
            }
            selectedmoldnumber = attrName;
            console.log("selectedmoldnumber" + selectedmoldnumber);
            var Id1 = event.getSource().getId();
            for (var t = 0; t < equipmentButton.length; t++) {
                if (equipmentButton[t].getText() == attrName) {
                    var receiptcount = Quantitytextfield.getValue();
                    if (mouldnumbercount < receiptcount) {
                        mouldnumbercount = mouldnumbercount + 1
                        console.log('equipmentButton: ', equipmentButton[t].setEnabled(true));
                        equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Reject)
                        var style = equipmentButton[t].getStyle()
                        console.log('style', style)
                        if (style == "Reject") {
                            count++;
                        }
                    } else {
                        mbox("ERROR", "Receipts", "You Have Reached Maximum number of Quantity");
                    }
                }
                console.log('equipmentButton: ', equipmentButton[t].getText());
            }
            console.log("count value issss  ::: " + count);
        }
        var selectedRowIndex = -1;
        var MoldSize = null;
        var MoldNumber = null;
        var MoldName = null;
        var ClosingBalance = null;
        MoldInventoryDataTable.attachRowSelect(function(event) {
            console.log("selectedRowIndex" + selectedRowIndex)
            selectedRowIndex = event.getParameter("rowContext");
            var data = MoldInventoryDataTable.getModel();
            MoldSize = data.getProperty("MoldSize", selectedRowIndex);
            MoldName = data.getProperty("MoldName", selectedRowIndex);
            ClosingBalance = data.getProperty("ClosingBalance", selectedRowIndex);
            console.log("moldsizeValue :::" + MoldSize)
        })

        function moldIssuedDetails() {
            if (verifyInputField()) {
                if (selectedmoldnumber != null && selectedmoldnumber != '') {
                    var quantity = parseInt(Quantitytextfield.getValue())
                    if (quantity <= mouldnumbercount) {
                        console.log("moldsizeValue " + MoldSize)
                        console.log("moldsizeValue " + MoldNumber)
                        console.log("moldsizeValue " + ClosingBalance)
                        var ClosingBalance = closingmoldData(sizetextfield.getValue())
                        console.log("ClosingBalance11" + ClosingBalance)
                        if (parseInt(ClosingBalance) >= quantity) {
                            var createJSONData = {};
                            var viewData = {};
                            viewData.MoldNumber = MoldNumber;
                            viewData.MoldName = MoldName;
                            viewData.ClosingBalance = parseInt(Quantitytextfield.getValue())
                            viewData.MoldSize = sizetextfield.getValue();
                            createJSONData.JSONEntityData = viewData;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/UpdateClosingBalance.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(response) {
                                    console.log("Result==>", response);
                                    ServerResponse.setText(JSON.stringify(response));
                                    getMoldInventory(MoldSize);
                                    for (i = 0; i < equipmentButton.length; i++) {
                                        var style = equipmentButton[i].getStyle()
                                        if (style == "Reject") {
                                            var selectedEquipment = equipmentButton[i].getText()
                                            console.log("selectedEquipment" + selectedEquipment);
                                            insertmoldInventory(selectedEquipment, MoldNumber);
                                        }
                                    }
                                    refreshmold()
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                    else ServerResponse.setText("Invalid Service Name");
                                },
                            });
                        } else {
                            mbox("ERROR", "Quantity", "Quantity is more than Closing Balance");
                        }
                    } else {
                        mbox("ERROR", "Mold Numbers", "Please select the Maximum of Mold Numbers.");
                    }
                } else {
                    mbox("ERROR", "Mold Numbers", "Please Select the Mold Numbers")
                }
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }

        function insertmoldInventory(selectedEquipment, MoldNumber) {
            var createJSONData = {};
            var data = {};
            data.LOTNumber = requestCombo.getValue();
            data.PONumber = lottextfield.getValue();
            data.WorkOrderNumber = workordertextfield.getValue();
            data.MoldSize = sizetextfield.getValue();
            data.Quantity = parseInt(Quantitytextfield.getValue());
            data.MoldNumber = selectedEquipment;
            data.MoldStatus = 'Issued';
            data.sessionUserId = sessionUserId;
            createJSONData.JSONEntityData = data;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/MoldInventoryHistory.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    loadMoldInventory();
                    loadMoldInventoryHistory();
                    loadOrderIds();
                    for (var t = 0; t < equipmentButton.length; t++) {
                        equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                        equipmentButton[t].setEnabled(true);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function closingmoldData(size) {
            console.log("ClosingMoldData");
            var ClosingBalance;
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "MoldInventory";
            oAttributeMapData.Condition = [{
                ColumnName: "MoldSize",
                Value: size
            }];
            oAttributeMapData.Projection = {
                ClosingBalance: true
            };
            oAttributeMapData.OrderBy = [{
                ColumnName: "Date",
                Desc: true
            }];
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    ClosingBalance = data[0].ClosingBalance;
                    console.log("ClosingBalance" + ClosingBalance);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            return ClosingBalance;
        }

        function refreshmold() {
            lottextfield.setValue('');
            workordertextfield.setValue('');
            sizetextfield.setValue('');
            Quantitytextfield.setValue('');
            ServerResponse.setText('');
            equipmentLayout.removeAllRows();
        }
        console.log("requistId");
        equipmentPanel.setTitle(new sap.ui.core.Title({
            text: "Mold Numbers"
        }));
        equipmentPanel.removeAllContent();
        equipmentPanel.addContent(equipmentLayout);
        layout.createRow('', requestId, requestCombo);
        layout.createRow('', lotnumberlable, lottextfield);
        layout.createRow('', workordernumberlable, workordertextfield);
        layout.createRow('', sizelable, sizetextfield);
        layout.createRow('', Quantitylable, Quantitytextfield, MoldIssuetextfield);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(ServerResponse);
        layout.createRow(serverResponseMLC);
        layout.createRow(equipmentCell);
        var serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT.setColSpan(8);
        serverResponseDT.addContent(MoldInventoryDataTable);
        var serverResponseHistoryDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseHistoryDT.setColSpan(8);
        serverResponseHistoryDT.addContent(MoldInventoryHistoryDataTable);
        layout.createRow(serverResponseDT);
        layout.createRow(serverResponseHistoryDT);
        return layout;
    }
});