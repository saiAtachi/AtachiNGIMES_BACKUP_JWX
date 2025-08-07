function changeActiveToInactive() {

	try {
		var sqlSelect = 'SELECT "LiveFlag","UserId" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ApplicationUser"';
		var connSlect = $.hdb.getConnection();

		var rs = connSlect.executeQuery(sqlSelect);
		var body = [];
		for (var i = 0; i < rs.length; i++) {

			var flaValue = rs[i].LiveFlag;
			var userid=rs[i].UserId;
			if (flaValue === null || flaValue === "TRUE") {

				var sqlupdate = 'Update "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ApplicationUser" set "LiveFlag"=? where "UserId"=?';
				connSlect.executeUpdate(sqlupdate, "FALSE",userid);
				connSlect.commit();
			} else {
				var sqlupdate = 'Update "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ApplicationUser" set "LoginStatus"=? where "UserId"=?';
				connSlect.executeUpdate(sqlupdate, "INACTIVE",userid);
				connSlect.commit();
			}

		}

		connSlect.close();
		
	} catch (exception) {
		
	}

}