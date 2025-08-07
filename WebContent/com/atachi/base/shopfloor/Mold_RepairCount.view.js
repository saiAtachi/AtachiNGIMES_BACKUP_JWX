sap.ui.jsview("com.atachi.base.shopfloor.Mold_RepairCount", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Mold_RepairCount";
    },
    createContent: function(oController) {
        console.log("ScreenName:Mold_UsageTime.view.js");
        var parNodes = [];
        var parNodesName = [];
        var keyArray = [];
        var parentArray = [];
        var keyParentArray = [];
        var keyNameArray = [];
        var selectedFurnes = null;
        var selectedMachine = null;
        var selectedSection = null;
        var selectedMold = null;
        var jsonObj = null;
        var moldCombo = null;
        var moldComboLabel = new sap.ui.commons.Label({
            text: "Mold Name:"
        });
        moldCombo = new sap.ui.commons.DropdownBox({
            change: function(oEvent) {
                assetMngmnt(moldCombo.getValue());
            }
        });
        moldCombo.addItem(new sap.ui.core.ListItem({
            text: 'Select'
        }));
        var AssetMgnmtTable = new sap.ui.table.DataTable({
            width: '1050px',
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var AssetMgnmtModel = new sap.ui.model.json.JSONModel();
        var AssetMgnmtCols = {
            "colls": [{
                "ColumnName": "Furnes Name",
                "BindingAttribute": "FurnesName"
            }, {
                "ColumnName": "Machine Name",
                "BindingAttribute": "MachineName"
            }, {
                "ColumnName": "Section Name",
                "BindingAttribute": "SectionName"
            }, {
                "ColumnName": "Mold Name",
                "BindingAttribute": "MoldName"
            }, {
                "ColumnName": "Mold Repair Count",
                "BindingAttribute": "MOULDCNT"
            }]
        };
        assetMngmnt();

        function assetMngmnt() {
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            var viewData = {};
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectMouldRepairCountData.xsjs",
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
                        AssetMgnmtModel.setData({
                            rows: datavalue,
                            AssetMgnmtCols: AssetMgnmtCols
                        });
                        AssetMgnmtTable.setModel(AssetMgnmtModel);
                        AssetMgnmtTable.bindAggregation("columns", "/AssetMgnmtCols/colls", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        AssetMgnmtTable.bindRows("/rows");
                    } else {
                        AssetMgnmtTable.bindRows("");
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                }
            });
        }
        console.log("parentNodes of the JSON::-->>" + parNodes);
        var depth = parNodes.length;
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1220px',
            columns: 1,
            widths: ['1220px']
        });
        layoutUnit.removeAllRows();
        var buttonArr = [];
        var sectionArr = [];
        var furnesArr = [];
        var machineArr = [];
        var moldArr = [];
        var FurnesLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 2,
            widths: ['180px', '180px']
        });
        var FurnesPanel = new sap.ui.commons.Panel({
            width: "400px"
        });
        FurnesPanel.setTitle(new sap.ui.core.Title({
            text: "Furnes Panel "
        }));
        FurnesPanel.removeAllContent();
        var MachineLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 2,
            widths: ['180px', '180px']
        });
        var MachinePanel = new sap.ui.commons.Panel({
            width: "400px"
        });
        MachinePanel.setTitle(new sap.ui.core.Title({
            text: "Machine Panel "
        }));
        MachinePanel.removeAllContent();
        var SectionLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 2,
            widths: ['180px', '180px']
        });
        var SectionPanel = new sap.ui.commons.Panel({
            width: "400px"
        });
        SectionPanel.setTitle(new sap.ui.core.Title({
            text: "Section Panel "
        }));
        SectionPanel.removeAllContent();
        var MoldLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 2,
            widths: ['180px', '180px']
        });
        var MoldPanel = new sap.ui.commons.Panel({
            width: "400px"
        });
        MoldPanel.setTitle(new sap.ui.core.Title({
            text: "Mold Panel "
        }));
        MoldPanel.removeAllContent();
        // getting data from database for buttons - start
        var viewData = {};
        viewData.EntityName = "Equipment";
        viewData.Condition = [{
            ColumnName: "Category.EquipmentCategoryName",
            Value: ["Furnace", "Machines", "Molds", "Sections"],
            ConType: "or"
        }];
        viewData.Projection = {
            EquipmentName: true,
            EquipmentId: true,
            Category: {
                EquipmentCategoryName: true
            }
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                console.log('data : ', data);
                console.log('data: ', data.length);
                if (sectionArr.length > 0) {
                    console.log('Restting equip arry11');
                    sectionArr = null;
                    sectionArr = [];
                    sectionArr.length = 0;
                }
                if (furnesArr.length > 0) {
                    console.log('Restting equip arry11');
                    furnesArr = null;
                    furnesArr = [];
                    furnesArr.length = 0;
                }
                if (machineArr.length > 0) {
                    console.log('Restting equip arry11');
                    machineArr = null;
                    machineArr = [];
                    machineArr.length = 0;
                }
                if (moldArr.length > 0) {
                    console.log('Restting equip arry11');
                    moldArr = null;
                    moldArr = [];
                    moldArr.length = 0;
                }
                var j = 0;
                var k = 0;
                var l = 0;
                var m = 0;
                for (var i = 0; i < data.length; i++) {
                    console.log("Equipments: " + data[i].EquipmentName);
                    console.log("Equipments category: " + data[i].Category.EquipmentCategoryName);
                    if (data[i].Category.EquipmentCategoryName != null && data[i].Category.EquipmentCategoryName != undefined && data[i].Category.EquipmentCategoryName != '' && data[i].Category.EquipmentCategoryName == 'Molds') {
                        moldCombo.addItem(new sap.ui.core.ListItem({
                            text: data[i].EquipmentName
                        }));
                    }
                }
                if (furnesArr.length > 0) {
                    console.log('Inside row create');
                    var equipLength = furnesArr.length;
                    console.log('equipLength', equipLength);
                    var lengthvar = equipLength / 5;
                    console.log('lengthvar', lengthvar);
                    lengthvar = parseInt(lengthvar);
                    console.log('afteeer lengthvar', lengthvar);
                    var secCnt = 0;
                    var secPanlCnt = 1;
                    for (var j = 0; j < furnesArr.length; j++) {
                        FurnesLayout.createRow(furnesArr[j], furnesArr[j + 1]);
                        FurnesLayout.createRow(furnesArr[j + 2], furnesArr[j + 3]);
                        FurnesPanel.addContent(FurnesLayout);
                        j = j + 3;
                        secCnt++;
                        secPanlCnt++;
                    };
                }
                if (machineArr.length > 0) {
                    console.log('Inside row create');
                    var equipLength = machineArr.length;
                    console.log('equipLength', equipLength);
                    var lengthvar = equipLength / 5;
                    console.log('lengthvar', lengthvar);
                    lengthvar = parseInt(lengthvar);
                    console.log('afteeer lengthvar', lengthvar);
                    var secCnt = 0;
                    var secPanlCnt = 1;
                    for (var j = 0; j < machineArr.length; j++) {
                        MachineLayout.createRow(machineArr[j], machineArr[j + 1]);
                        MachineLayout.createRow(machineArr[j + 2], machineArr[j + 3]);
                        MachinePanel.addContent(MachineLayout);
                        j = j + 3;
                        secCnt++;
                        secPanlCnt++;
                    };
                }
                if (sectionArr.length > 0) {
                    console.log('Inside row create');
                    var equipLength = sectionArr.length;
                    console.log('equipLength', equipLength);
                    var lengthvar = equipLength / 5;
                    console.log('lengthvar', lengthvar);
                    lengthvar = parseInt(lengthvar);
                    console.log('afteeer lengthvar', lengthvar);
                    var secCnt = 0;
                    var secPanlCnt = 1;
                    for (var j = 0; j < sectionArr.length; j++) {
                        SectionLayout.createRow(sectionArr[j], sectionArr[j + 1]);
                        SectionLayout.createRow(sectionArr[j + 2], sectionArr[j + 3]);
                        SectionPanel.addContent(SectionLayout);
                        j = j + 3;
                        secCnt++;
                        secPanlCnt++;
                    };
                }
                if (moldArr.length > 0) {
                    console.log('Inside row create');
                    var equipLength = moldArr.length;
                    console.log('equipLength', equipLength);
                    var lengthvar = equipLength / 5;
                    console.log('lengthvar', lengthvar);
                    lengthvar = parseInt(lengthvar);
                    console.log('afteeer lengthvar', lengthvar);
                    var secCnt = 0;
                    var secPanlCnt = 1;
                    for (var j = 0; j < moldArr.length; j++) {
                        MoldLayout.createRow(moldArr[j], moldArr[j + 1]);
                        MoldLayout.createRow(moldArr[j + 2], moldArr[j + 3]);
                        MoldPanel.addContent(MoldLayout);
                        j = j + 3;
                        secCnt++;
                        secPanlCnt++;
                    };
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // Getting data from database for buttons - end
        var SectionCell = new sap.ui.commons.layout.MatrixLayoutCell();
        SectionCell.setColSpan(10);
        SectionCell.addContent(SectionPanel);
        var MoldCell = new sap.ui.commons.layout.MatrixLayoutCell();
        MoldCell.setColSpan(10);
        MoldCell.addContent(MoldPanel);
        var TestLayout3 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1000px',
            columns: 2,
            widths: ['500px', '500px']
        });
        var saveCancelLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 3,
            widths: ['100px', '150px', '150px']
        });
        var AssetMgnmtPanel = new sap.ui.commons.Panel({
            width: "1050px",
        });
        AssetMgnmtPanel.setTitle(new sap.ui.core.Title({
            text: "Mold Repair Count"
        }));
        AssetMgnmtPanel.removeAllContent();
        AssetMgnmtPanel.addContent(AssetMgnmtTable);
        var AssetMgnmtCell = new sap.ui.commons.layout.MatrixLayoutCell();
        AssetMgnmtCell.setColSpan(10);
        AssetMgnmtCell.addContent(AssetMgnmtPanel);
        TestLayout3.createRow(FurnesPanel, MachinePanel);
        TestLayout3.createRow(SectionPanel, MoldPanel);
        layoutUnit.createRow(saveCancelLayout);
        layoutUnit.createRow(AssetMgnmtCell);
        // Kihsore Changes end
        return layoutUnit;
    }
});