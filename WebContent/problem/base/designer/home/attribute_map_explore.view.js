sap.ui.jsview("problem.base.designer.home.attribute_map_explore", {
    getControllerName: function() {
        return "problem.base.designer.home.attribute_map_explore";
    },
    createContent: function(oController) {
        // creating table for attribute.
        attributeDataTable = new sap.ui.table.DataTable({
            // width: "50%",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        updateStatusTextView = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // creating layout for attribute.
        var attrUpdateLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '370px',
            height: '193px',
            columns: 2,
            widths: ['180px', '205px']
        });
        oMLC_attr = new sap.ui.commons.layout.MatrixLayoutCell();
        oMLC_attr.setColSpan(3);
        oMLC_attr.addContent(attributeDataTable);
        oMLC_UpdateTV = new sap.ui.commons.layout.MatrixLayoutCell();
        oMLC_UpdateTV.setColSpan(3);
        oMLC_UpdateTV.addContent(updateStatusTextView);
        attrUpdateLayout.createRow(oMLC_attr);
        attrUpdateLayout.createRow(oMLC_UpdateTV);
        return attrUpdateLayout;
    }
});