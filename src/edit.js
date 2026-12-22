/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useEffect } from "@wordpress/element";
import { useBlockProps, RichText, MediaUpload } from "@wordpress/block-editor";
import { Button } from "@wordpress/components";
import { select } from "@wordpress/data";

/**
 * Internal dependencies
 */
import classnames from "classnames";

import Inspector from "./inspector";
import TestimonialIcon from "./icon";
import { Templates } from './templates/templates'

const {
	duplicateBlockIdFix,
	BrowseTemplate
} = window.EBTestimonialControls;


import Style from "./style";

import QuoteSVG from "./quoteIconSVG";
import { INFO_AFTER_DESCRIPTION } from "./constants";

const Edit = (props) => {
	const { attributes, setAttributes, className, clientId, isSelected, name } = props;
	const {
		resOption,
		blockId,
		blockMeta,
		avatarInline,
		imageId,
		imageUrl,
		userName,
		companyName,
		description,
		enableQuote,
		classHook,
		layoutPreset,
		showRating,
		rating,
		ratingIndivisual,
		showBlockContent
	} = attributes;

	// this useEffect is for creating a unique id for each block's unique className by a random unique number
	useEffect(() => {
		const BLOCK_PREFIX = "eb-testimonial";
		duplicateBlockIdFix({
			BLOCK_PREFIX,
			blockId,
			setAttributes,
			select,
			clientId,
		});
		// Re-run when blockId changes: inserting a template swaps in the template's
		// hard-coded blockId after mount, so two blocks from the same template
		// would otherwise share one ID and overwrite each other's styles.
	}, [blockId]);

	const infoAfterDescription = INFO_AFTER_DESCRIPTION.includes(layoutPreset);

	const blockProps = useBlockProps({
		className: classnames(className, `eb-guten-block-main-parent-wrapper`),
	});

	const replaceString = (str, find, replace) => {
		if (!str || !find) {
			return str || "";
		}
		return str.replace(new RegExp(find, "g"), replace);
	};

	blockProps.className = replaceString(blockProps.className, "eb-testimonial-wrapper", "");
	blockProps.className = replaceString(blockProps.className, blockId, "");

	return (
		<>
			{isSelected && showBlockContent && <Inspector attributes={attributes} setAttributes={setAttributes} />}
			<div {...blockProps}>
				<Style {...props} />

				<BrowseTemplate
					{...props}
					Icon={TestimonialIcon}
					title={"Testimonial"}
					description={"Choose a template for the Testimonial or start blank."}
					patterns={Templates}
				/>

				{showBlockContent && (
					<>
						<div className={`eb-parent-wrapper eb-parent-${blockId} ${classHook}`}>
							<div className={`eb-testimonial-wrapper ${blockId} ${layoutPreset}`} data-id={blockId}>
								<div className="eb-testimonial-container">
									<div className={`eb-avatar-container ${avatarInline ? "avatar-inline" : "avatar-basic"}`}>
										{/*
										  Always rendered, as before ab27448. Unmounting it when the
										  block lost selection collapsed the avatar box on mousedown, so
										  whatever sat below (the next block's "Choose" button) moved up
										  before mouseup and the click was lost. The upload placeholder is
										  hidden, not removed, while the block is not selected.
										*/}
										<div className="image-container">
											<div className="eb-avatar-style" />
											<MediaUpload
												onSelect={(media) =>
													setAttributes({
														imageUrl: media.url,
														imageId: media.id,
													})
												}
												type="image"
												value={imageId}
												render={({ open }) =>
													!imageUrl && (
														<Button
															className="eb-testimonial-image components-button"
															label={__("Upload Image", "testimonial-wp-block")}
															icon="format-image"
															onClick={open}
															style={isSelected ? undefined : { visibility: "hidden" }}
															aria-hidden={isSelected ? undefined : true}
															tabIndex={isSelected ? undefined : -1}
														/>
													)
												}
											/>
										</div>

										{!infoAfterDescription && (
											<div className="eb-userinfo-container">
												<RichText
													tagName="p"
													className="eb-testimonial-username"
													value={userName}
													onChange={(newName) =>
														setAttributes({
															userName: newName,
														})
													}
												/>

												<RichText
													tagName="p"
													className="eb-testimonial-company"
													value={companyName}
													onChange={(newName) =>
														setAttributes({
															companyName: newName,
														})
													}
												/>

												{showRating && !ratingIndivisual && rating != 0 && (
													<div className={`eb-testimonial-rating rating-${rating}`}>
														<i className="fa fa-star" aria-hidden="true"></i>
														<i className="fa fa-star" aria-hidden="true"></i>
														<i className="fa fa-star" aria-hidden="true"></i>
														<i className="fa fa-star" aria-hidden="true"></i>
														<i className="fa fa-star" aria-hidden="true"></i>
													</div>
												)}
											</div>
										)}
									</div>

									<div className="eb-description-container">
										{enableQuote && (
											<div className="eb-testimonial-quote-style">
												<QuoteSVG />
											</div>
										)}

										<RichText
											tagName="p"
											className="eb-testimonial-description"
											value={description}
											onChange={(newText) => setAttributes({ description: newText })}
										/>
										{showRating && ratingIndivisual && rating != 0 && (
											<div className={`eb-testimonial-rating rating-${rating}`}>
												<i className="fa fa-star" aria-hidden="true"></i>
												<i className="fa fa-star" aria-hidden="true"></i>
												<i className="fa fa-star" aria-hidden="true"></i>
												<i className="fa fa-star" aria-hidden="true"></i>
												<i className="fa fa-star" aria-hidden="true"></i>
											</div>
										)}
									</div>

									{infoAfterDescription && (
										<div className="eb-userinfo-container">
											<RichText
												tagName="p"
												className="eb-testimonial-username"
												value={userName}
												onChange={(newName) => setAttributes({ userName: newName })}
											/>

											<RichText
												tagName="p"
												className="eb-testimonial-company"
												value={companyName}
												onChange={(newName) =>
													setAttributes({
														companyName: newName,
													})
												}
											/>

											{showRating && !ratingIndivisual && rating != 0 && (
												<div className={`eb-testimonial-rating rating-${rating}`}>
													<i className="fa fa-star" aria-hidden="true"></i>
													<i className="fa fa-star" aria-hidden="true"></i>
													<i className="fa fa-star" aria-hidden="true"></i>
													<i className="fa fa-star" aria-hidden="true"></i>
													<i className="fa fa-star" aria-hidden="true"></i>
												</div>
											)}
										</div>
									)}
								</div>
							</div>
						</div>
					</>
				)}

			</div>
		</>
	);
};

export default Edit;
